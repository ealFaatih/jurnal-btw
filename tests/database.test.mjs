import assert from 'node:assert/strict';
import { mkdtempDisposableSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';

import { initializeDatabase, UnsupportedDatabaseVersion } from '../src/database/migrations.ts';
import { createProfileRepository } from '../src/database/profileRepository.ts';

// Only the async Expo API is adapted. SQLite itself executes all SQL and transactions.
function connect(t, file = ':memory:') {
  const db = new DatabaseSync(file, { enableForeignKeyConstraints: false });
  t.after(() => {
    if (db.isOpen) db.close();
  });
  const connection = {
    execAsync: async sql => db.exec(sql),
    runAsync: async (sql, params) => db.prepare(sql).run(...params),
    getFirstAsync: async (sql, params = []) => db.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql, params = []) => db.prepare(sql).all(...params),
  };
  return {
    db,
    connection,
    run: (sql, ...args) => db.prepare(sql).run(...args),
    scalar: (sql, ...args) => Object.values(db.prepare(sql).get(...args))[0],
  };
}

async function initialized(t) {
  const fixture = connect(t);
  await initializeDatabase(fixture.connection);
  return fixture;
}

const instant = '2024-02-29T23:59:59.999Z';
const start = '2024-02-29';
const next = '2024-03-01';
const routine = 'INSERT INTO routines (id, created_at) VALUES (?, ?)';
const version = `INSERT INTO routine_versions
  (id, routine_id, title, effective_from, effective_until, weekdays_mask, reminder_time)
  VALUES (?, ?, 'Example', ?, ?, ?, ?)`;
const task = `INSERT INTO daily_tasks (routine_id, version_id, local_date, title_snapshot, completed_at)
  VALUES (?, ?, ?, 'Example', ?)`;
const journal = `INSERT INTO journal_entries
  (local_date, title, content, category, created_at, updated_at)
  VALUES (?, 'Example', ?, 'Idea', ?, ?)`;
const expense = `INSERT INTO expenses (category_id, amount_idr, expense_date, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?)`;

test('v1 creates eight empty tables, expected indexes and enables FK enforcement', async t => {
  const { db, scalar } = await initialized(t);
  assert.equal(scalar('PRAGMA user_version'), 1);
  assert.equal(scalar('PRAGMA foreign_keys'), 1);
  const tables = ['daily_tasks', 'expense_categories', 'expenses', 'journal_entries',
    'profile', 'routine_versions', 'routines', 'settings'];
  const actual = db.prepare("SELECT name FROM sqlite_schema WHERE type = 'table' ORDER BY name").all();
  assert.deepEqual(actual.map(row => row.name), tables);
  for (const table of tables) assert.equal(scalar(`SELECT count(*) FROM ${table}`), 0);
  const indexes = {
    daily_tasks_date: ['local_date'],
    routine_versions_start: ['routine_id', 'effective_from'],
    journal_entries_date: ['local_date'],
    expenses_date: ['expense_date'],
    expenses_category_date: ['category_id', 'expense_date'],
  };
  for (const [name, columns] of Object.entries(indexes)) {
    const rows = db.prepare('SELECT name FROM pragma_index_info(?) ORDER BY seqno').all(name);
    assert.deepEqual(rows.map(row => row.name), columns);
  }
  assert.equal(scalar('PRAGMA integrity_check'), 'ok');
});

test('repeat initialization and file reopen preserve bound content and re-enable foreign keys', async t => {
  const dir = mkdtempDisposableSync(join(tmpdir(), 'jurnal-btw-test-'));
  const file = join(dir.path, 'fixture.db');
  try {
    await checkReopen(t, file);
  } finally {
    // Windows requires both connection cleanup hooks to run before removing the file.
    t.after(() => dir.remove());
  }
});

async function checkReopen(t, file) {
  const first = connect(t, file);
  await initializeDatabase(first.connection);
  const content = "Orbit '7'; SELECT ? 🪐";
  first.run(journal, next, content, instant, instant);
  const versionBefore = first.scalar('PRAGMA schema_version');
  await initializeDatabase(first.connection);
  first.db.close();

  const second = connect(t, file);
  const writer = connect(t, file);
  writer.db.exec('BEGIN IMMEDIATE');
  assert.equal(second.scalar('PRAGMA foreign_keys'), 0);
  await assert.rejects(initializeDatabase(second.connection), /locked/);
  assert.equal(writer.db.isTransaction, true);
  writer.db.exec('ROLLBACK');
  writer.db.close();
  await initializeDatabase(second.connection);
  assert.equal(second.scalar('PRAGMA foreign_keys'), 1);
  assert.equal(second.scalar('PRAGMA schema_version'), versionBefore);
  assert.equal(second.scalar('SELECT content FROM journal_entries'), content);
  assert.equal(second.scalar('SELECT count(*) FROM journal_entries'), 1);
  assert.equal(second.scalar('PRAGMA integrity_check'), 'ok');
}

test('profile stays local across repository reload and reopening the SQLite file', async t => {
  const dir = mkdtempDisposableSync(join(tmpdir(), 'jurnal-btw-profile-'));
  const file = join(dir.path, 'fixture.db');
  try {
    const first = connect(t, file);
    await initializeDatabase(first.connection);
    const profiles = createProfileRepository(first.connection);
    assert.equal(await profiles.read(), null);
    const name = "Orbit '7'; SELECT ? 🌙";
    assert.deepEqual(await profiles.create('  ' + name + '  '), { name });
    const reloaded = createProfileRepository(first.connection);
    assert.deepEqual(await reloaded.read(), { name });
    first.db.close();

    const second = connect(t, file);
    await initializeDatabase(second.connection);
    const reopened = createProfileRepository(second.connection);
    assert.deepEqual(await reopened.read(), { name });
    const updated = '星'.repeat(39) + '🌙';
    assert.deepEqual(await reopened.rename('  ' + updated), { name: updated });
    second.db.close();

    const third = connect(t, file);
    await initializeDatabase(third.connection);
    assert.deepEqual(await createProfileRepository(third.connection).read(), { name: updated });
    assert.equal(third.scalar('SELECT count(*) FROM profile'), 1);
    assert.equal(third.scalar('SELECT count(*) FROM settings'), 0);
    assert.equal(third.scalar('PRAGMA integrity_check'), 'ok');
  } finally {
    t.after(() => dir.remove());
  }
});

test('invalid names leave the empty or previously saved profile intact', async t => {
  const { connection } = await initialized(t);
  const profiles = createProfileRepository(connection);
  const cases = [
    ['', 'required'], [' \t\u200b', 'required'], ['🌙'.repeat(41), 'tooLong'],
    ['a\0b', 'invalid'], ['\ud800', 'invalid'],
  ];
  for (const [value, error] of cases) {
    assert.deepEqual(await profiles.create(value), { error });
  }
  assert.equal(await profiles.read(), null);
  await profiles.create('Orbit');
  for (const [value, error] of cases) {
    assert.deepEqual(await profiles.rename(value), { error });
  }
  assert.deepEqual(await profiles.read(), { name: 'Orbit' });
});

test('concurrent creation cannot overwrite the winner and edits require an existing profile', async t => {
  const { connection, scalar } = await initialized(t);
  const profiles = createProfileRepository(connection);
  await assert.rejects(profiles.rename('Missing'), /write failed/);
  const attempts = await Promise.allSettled([profiles.create('Orbit'), profiles.create('Comet')]);
  assert.equal(attempts.filter(result => result.status === 'rejected').length, 1);
  assert.deepEqual(await profiles.read(), attempts.find(result => result.status === 'fulfilled').value);
  assert.equal(scalar('SELECT count(*) FROM profile'), 1);
});

test('failed profile writes can be retried and preserve the last committed name', async t => {
  const { connection, db } = await initialized(t);
  const profiles = createProfileRepository(connection);
  db.exec('PRAGMA query_only = ON');
  await assert.rejects(profiles.create('Orbit'), /readonly/);
  assert.equal(await profiles.read(), null);
  db.exec('PRAGMA query_only = OFF');
  await profiles.create('Orbit');
  db.exec('PRAGMA query_only = ON');
  await assert.rejects(profiles.rename('Comet'), /readonly/);
  assert.deepEqual(await profiles.read(), { name: 'Orbit' });
  db.exec('PRAGMA query_only = OFF');
  await profiles.rename('Comet');
  assert.deepEqual(await profiles.read(), { name: 'Comet' });
});

test('a failed read or invalid stored name must not signal an empty profile', async t => {
  const { connection, db } = await initialized(t);
  const profiles = createProfileRepository(connection);
  await profiles.create('Orbit');
  let failing = true;
  const retry = createProfileRepository({
    ...connection,
    async getFirstAsync(...args) {
      if (failing) throw new Error('Read failed');
      return connection.getFirstAsync(...args);
    },
  });
  await assert.rejects(retry.read(), /Read failed/);
  failing = false;
  assert.deepEqual(await retry.read(), { name: 'Orbit' });
  db.exec("PRAGMA ignore_check_constraints = ON; UPDATE profile SET name = ''; PRAGMA ignore_check_constraints = OFF");
  await assert.rejects(profiles.read(), /Invalid stored profile/);
});

test('refuse to migrate if FK enforcement cannot be enabled', async t => {
  const { connection, scalar } = connect(t);
  await assert.rejects(initializeDatabase({
    ...connection,
    async execAsync(sql) {
      if (sql !== 'PRAGMA foreign_keys = ON') await connection.execAsync(sql);
    },
  }), /Foreign keys unavailable/);
  assert.equal(scalar('SELECT count(*) FROM sqlite_schema'), 0);
  assert.equal(scalar('PRAGMA user_version'), 0);
});

test('a real SQL failure after setting the version rolls back both DDL and version', async t => {
  const { db, connection, scalar } = connect(t);
  await assert.rejects(initializeDatabase({
    ...connection,
    async execAsync(sql) {
      await connection.execAsync(sql);
      if (sql === 'PRAGMA user_version = 1') db.exec('INSERT INTO profile VALUES (2, NULL)');
    },
  }), /constraint failed/i);
  assert.equal(db.isTransaction, false);
  assert.equal(scalar('PRAGMA user_version'), 0);
  assert.equal(scalar('SELECT count(*) FROM sqlite_schema'), 0);
  await initializeDatabase(connection);
  assert.equal(scalar('PRAGMA user_version'), 1);
});

test('reject future, negative, unversioned and incomplete schemas without altering existing data', async t => {
  for (const version of [2, -1, 0, 1]) {
    const { db, connection, scalar } = connect(t);
    db.exec(`CREATE TABLE fixture (id INTEGER); INSERT INTO fixture VALUES (17); PRAGMA user_version = ${version}`);
    await assert.rejects(initializeDatabase(connection),
      version === 2 || version < 0 ? UnsupportedDatabaseVersion : /Unrecognized/);
    assert.equal(scalar('SELECT id FROM fixture'), 17);
    assert.equal(scalar('PRAGMA user_version'), version);
    assert.equal(scalar('SELECT count(*) FROM sqlite_schema'), 1);
    assert.equal(db.isTransaction, false);
  }
});

test('profile is a singleton and settings have unique keys with valid preference values', async t => {
  const { run } = await initialized(t);
  const profile = 'INSERT INTO profile VALUES (?, ?)';
  for (const name of ['', '  ', '\t\n', '\u200b', 'x'.repeat(41), null]) {
    assert.throws(() => run(profile, 1, name), /constraint/);
  }
  assert.throws(() => run(profile, 2, 'Orbit'), /CHECK/);
  run(profile, 1, '🪐'.repeat(40));
  assert.throws(() => run(profile, 1, 'Orbit'), /UNIQUE/);
  const setting = 'INSERT INTO settings VALUES (?, ?)';
  assert.throws(() => run(setting, null, 'id'), /NOT NULL/);
  assert.throws(() => run(setting, 'language', 'xx'), /CHECK/);
  assert.throws(() => run(setting, 'theme', 'unknown'), /CHECK/);
  run(setting, 'theme', 'system');
  assert.throws(() => run(setting, 'theme', 'dark'), /UNIQUE/);
});

test('routine intervals allow adjacency and block overlap on insert and update', async t => {
  const { run } = await initialized(t);
  run(routine, 1, instant);
  run(routine, 2, instant);
  assert.throws(() => run(version, 10, 9, start, null, 1, null), /FOREIGN KEY/);
  for (const mask of [0, 1.5, 128]) {
    assert.throws(() => run(version, 10, 1, start, null, mask, null), /CHECK|INTEGER/);
  }
  for (const time of ['24:00', '12:60', '8:30', '23:59:00']) {
    assert.throws(() => run(version, 10, 1, start, null, 1, time), /CHECK/);
  }
  assert.throws(() => run(version, 10, 1, next, next, 1, null), /CHECK/);
  run(version, 10, 1, start, next, 127, '23:59');
  run(version, 11, 1, next, null, 1, '00:00');
  run(version, 12, 2, start, null, 1, null);
  assert.throws(() => run(version, 13, 1, '2024-02-28', next, 1, null), /Overlapping/);
  assert.throws(() => run(version, 13, 1, '2025-01-01', null, 1, null), /Overlapping/);
  assert.throws(() => run('UPDATE routine_versions SET effective_until = NULL WHERE id = 10'), /Overlapping/);
  assert.throws(() => run('UPDATE routine_versions SET routine_id = 1 WHERE id = 12'), /Overlapping/);
  run('UPDATE routine_versions SET effective_until = ? WHERE id = 11', '2024-03-02');
});

test('tasks cannot duplicate a day, mix up routine versions or lose referenced history', async t => {
  const { run, scalar } = await initialized(t);
  run(routine, 1, instant);
  run(routine, 2, instant);
  run(version, 10, 1, start, null, 127, null);
  assert.throws(() => run(task, 2, 10, start, null), /FOREIGN KEY/);
  assert.throws(() => run(task, 1, 99, start, null), /FOREIGN KEY/);
  run(task, 1, 10, start, instant);
  assert.throws(() => run(task, 1, 10, start, null), /UNIQUE/);
  assert.throws(() => run('DELETE FROM routine_versions WHERE id = 10'), /FOREIGN KEY/);
  assert.throws(() => run('DELETE FROM routines WHERE id = 1'), /FOREIGN KEY/);
  assert.equal(scalar('SELECT completed_at FROM daily_tasks'), instant);
});

test('real calendar dates and UTC instants stay separate and journal creation time is immutable', async t => {
  const { run, scalar } = await initialized(t);
  for (const date of ['2023-02-29', '2024-04-31', '2024-1-01', '2024-00-01', instant, 'invalid']) {
    assert.throws(() => run(journal, date, 'Fixture', instant, instant), /CHECK/);
  }
  for (const time of [start, '2024-03-01T24:00:00.000Z', '2023-02-29T00:00:00.000Z',
    '2024-03-01T00:00:00.000+07:00', '2024-03-01T00:00:00.000', 'invalid']) {
    assert.throws(() => run(journal, next, 'Fixture', time, instant), /CHECK/);
  }
  run(journal, next, 'One', instant, instant);
  run(journal, next, 'Two', instant, instant);
  assert.equal(scalar('SELECT count(*) FROM journal_entries WHERE local_date = ?', next), 2);
  assert.throws(() => run('UPDATE journal_entries SET created_at = ?', '2024-03-01T00:00:00.000Z'), /immutable/);
});

test('expenses require positive safe integer rupiah and retain their archived category', async t => {
  const { run, scalar } = await initialized(t);
  assert.throws(() => run('INSERT INTO expense_categories (name) VALUES (?)', ' \t'), /CHECK/);
  run('INSERT INTO expense_categories (id, name) VALUES (?, ?)', 1, 'Fixture');
  for (const amount of [0, -1, 0.5, Number.MAX_SAFE_INTEGER + 1, 'Rp1.000', '', null]) {
    assert.throws(() => run(expense, 1, amount, start, instant, instant), /CHECK|INTEGER|NOT NULL/);
  }
  assert.throws(() => run(expense, null, 1, start, instant, instant), /NOT NULL/);
  assert.throws(() => run(expense, 2, 1, start, instant, instant), /FOREIGN KEY/);
  run(expense, 1, Number.MAX_SAFE_INTEGER, start, instant, instant);
  run('UPDATE expense_categories SET archived_at = ?', instant);
  assert.throws(() => run('DELETE FROM expense_categories'), /FOREIGN KEY/);
  assert.equal(scalar('SELECT typeof(amount_idr) FROM expenses'), 'integer');
  assert.equal(scalar('SELECT amount_idr FROM expenses'), Number.MAX_SAFE_INTEGER);
  assert.equal(scalar('PRAGMA integrity_check'), 'ok');
});

test('a pre-existing orphan stops initialization without deleting records', async t => {
  const { db, connection, run, scalar } = await initialized(t);
  db.exec('PRAGMA foreign_keys = OFF');
  run(expense, 9, 1, start, instant, instant);
  await assert.rejects(initializeDatabase(connection), /Invalid database references/);
  assert.equal(scalar('PRAGMA foreign_keys'), 1);
  assert.equal(scalar('SELECT category_id FROM expenses'), 9);
  assert.equal(db.isTransaction, false);
});
