import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { initializeDatabase } from './migrations';

export { UnsupportedDatabaseVersion } from './migrations';

let pending: Promise<SQLiteDatabase> | undefined;

async function openDatabase() {
  const db = await openDatabaseAsync('jurnal-btw.db', { useNewConnection: true });
  try {
    await initializeDatabase(db);
    return db;
  } catch (error) {
    await db.closeAsync().catch(() => {});
    throw error;
  }
}

// Share a single initialized connection for the app runtime, including concurrent callers.
export function getDatabase(): Promise<SQLiteDatabase> {
  pending ??= openDatabase().catch(error => {
    pending = undefined;
    throw error;
  });
  return pending;
}
