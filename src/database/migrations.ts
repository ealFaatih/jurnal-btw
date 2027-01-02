import type { SQLiteDatabase } from 'expo-sqlite';

type Connection = Pick<SQLiteDatabase, 'execAsync' | 'getFirstAsync' | 'getAllAsync'>;

// Only migration-owned column names enter SQL templates. Bind all runtime values.
// IS rejects an invalid input even when SQLite's date functions return NULL.
function localDate(column: string) {
  return `length(${column}) = 10 AND date(${column}, '+0 days') IS ${column}`;
}

function utcInstant(column: string) {
  return `length(${column}) = 24 AND
    strftime('%Y-%m-%dT%H:%M:%fZ', ${column}, '+0 seconds') IS ${column}`;
}

const auditColumns = `
  created_at TEXT NOT NULL CHECK (${utcInstant('created_at')}),
  updated_at TEXT NOT NULL CHECK (${utcInstant('updated_at')})`;

// Whitespace and invisible characters rejected by the Phase 4 profile validator.
const nonBlankName = `length(trim(name, char(
  9,10,11,12,13,32,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,
  8202,8203,8204,8205,8206,8207,8232,8233,8239,8287,8288,12288,65279
))) > 0 AND instr(name, char(0)) = 0`;

function preventOverlap(event: 'INSERT' | 'UPDATE') {
  return `CREATE TRIGGER routine_versions_overlap_${event.toLowerCase()}
    BEFORE ${event} ON routine_versions
    WHEN EXISTS (
      SELECT 1 FROM routine_versions AS existing
      WHERE existing.routine_id = NEW.routine_id
        ${event === 'UPDATE' ? 'AND existing.id <> OLD.id' : ''}
        AND (existing.effective_until IS NULL OR NEW.effective_from < existing.effective_until)
        AND (NEW.effective_until IS NULL OR existing.effective_from < NEW.effective_until)
    )
    BEGIN
      SELECT RAISE(ABORT, 'Overlapping routine versions');
    END`;
}

// Keep released migrations immutable. Append a step for each new user_version.
const schemaV1 = [
  `CREATE TABLE profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL CHECK (${nonBlankName} AND length(name) <= 40)
  ) STRICT`,
  `CREATE TABLE settings (
    key TEXT PRIMARY KEY NOT NULL CHECK (length(trim(key)) > 0),
    value TEXT NOT NULL,
    CHECK (key <> 'language' OR value IN ('id', 'en')),
    CHECK (key <> 'theme' OR value IN ('light', 'dark', 'system'))
  ) STRICT`,
  `CREATE TABLE routines (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL CHECK (${utcInstant('created_at')}),
    archived_at TEXT CHECK (archived_at IS NULL OR (${utcInstant('archived_at')}))
  ) STRICT`,
  `CREATE TABLE routine_versions (
    id INTEGER PRIMARY KEY,
    routine_id INTEGER NOT NULL REFERENCES routines(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    description TEXT,
    effective_from TEXT NOT NULL CHECK (${localDate('effective_from')}),
    effective_until TEXT CHECK (effective_until IS NULL OR
      (${localDate('effective_until')} AND effective_until > effective_from)),
    weekdays_mask INTEGER NOT NULL CHECK (weekdays_mask BETWEEN 1 AND 127),
    reminder_time TEXT CHECK (reminder_time IS NULL OR
      (reminder_time GLOB '[0-2][0-9]:[0-5][0-9]' AND reminder_time < '24:00')),
    UNIQUE (routine_id, id)
  ) STRICT`,
  `CREATE TABLE daily_tasks (
    id INTEGER PRIMARY KEY,
    routine_id INTEGER NOT NULL REFERENCES routines(id) ON DELETE RESTRICT,
    version_id INTEGER NOT NULL,
    local_date TEXT NOT NULL CHECK (${localDate('local_date')}),
    title_snapshot TEXT NOT NULL,
    completed_at TEXT CHECK (completed_at IS NULL OR (${utcInstant('completed_at')})),
    UNIQUE (routine_id, local_date),
    FOREIGN KEY (routine_id, version_id) REFERENCES routine_versions(routine_id, id)
      ON DELETE RESTRICT
  ) STRICT`,
  `CREATE TABLE journal_entries (
    id INTEGER PRIMARY KEY,
    local_date TEXT NOT NULL CHECK (${localDate('local_date')}),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    ${auditColumns}
  ) STRICT`,
  `CREATE TABLE expense_categories (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL CHECK (${nonBlankName}),
    archived_at TEXT CHECK (archived_at IS NULL OR (${utcInstant('archived_at')}))
  ) STRICT`,
  `CREATE TABLE expenses (
    id INTEGER PRIMARY KEY,
    category_id INTEGER NOT NULL REFERENCES expense_categories(id) ON DELETE RESTRICT,
    amount_idr INTEGER NOT NULL CHECK (amount_idr BETWEEN 1 AND 9007199254740991),
    expense_date TEXT NOT NULL CHECK (${localDate('expense_date')}),
    note TEXT,
    ${auditColumns}
  ) STRICT`,
  'CREATE INDEX daily_tasks_date ON daily_tasks(local_date)',
  'CREATE INDEX routine_versions_start ON routine_versions(routine_id, effective_from)',
  'CREATE INDEX journal_entries_date ON journal_entries(local_date)',
  'CREATE INDEX expenses_date ON expenses(expense_date)',
  'CREATE INDEX expenses_category_date ON expenses(category_id, expense_date)',
  preventOverlap('INSERT'),
  preventOverlap('UPDATE'),
  `CREATE TRIGGER journal_created_at_immutable
    BEFORE UPDATE OF created_at ON journal_entries
    WHEN NEW.created_at <> OLD.created_at
    BEGIN
      SELECT RAISE(ABORT, 'Journal creation time is immutable');
    END`,
];

// A future ALTER step can have different migration statements and resulting definitions.
const migrations = [{ statements: schemaV1, definitions: schemaV1 }];

export class UnsupportedDatabaseVersion extends Error {}

async function verifySchema(db: Connection, version: number) {
  const expected = version === 0 ? [] : migrations[version - 1].definitions;
  const objects = await db.getAllAsync<{ sql: string }>(
    'SELECT sql FROM sqlite_schema WHERE name NOT GLOB ?',
    ['sqlite_*'],
  );
  // Reject foreign or partial databases even if their version number happens to match.
  const definitions = new Set(objects.map(({ sql }) => sql));
  if (objects.length !== expected.length || expected.some(sql => !definitions.has(sql))) {
    throw new Error('Unrecognized database schema');
  }
}

export async function initializeDatabase(db: Connection): Promise<void> {
  // PRAGMA foreign_keys is per connection and cannot be changed inside a transaction.
  await db.execAsync('PRAGMA foreign_keys = ON');
  const keys = await db.getFirstAsync<{ foreign_keys: number }>('PRAGMA foreign_keys');
  if (keys?.foreign_keys !== 1) throw new Error('Foreign keys unavailable');

  // Reserve the writer before reading the version. The caller owns this connection.
  await db.execAsync('BEGIN IMMEDIATE');
  try {
    const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
    if (!row || !Number.isInteger(row.user_version) ||
        row.user_version < 0 || row.user_version > migrations.length) {
      throw new UnsupportedDatabaseVersion();
    }

    await verifySchema(db, row.user_version);
    for (let i = row.user_version; i < migrations.length; i++) {
      await db.execAsync(migrations[i].statements.join(';\n'));
      await verifySchema(db, i + 1);
      // SQLite does not bind PRAGMA assignments. The version comes from the array index.
      await db.execAsync(`PRAGMA user_version = ${i + 1}`);
    }

    if (await db.getFirstAsync('PRAGMA foreign_key_check')) {
      throw new Error('Invalid database references');
    }
    await db.execAsync('COMMIT');
  } catch (error) {
    // Some SQLite errors roll back automatically. Preserve the original failure.
    await db.execAsync('ROLLBACK').catch(() => {});
    throw error;
  }
}
