import { validateName, type NameResult } from '../profile/name.ts';
import type { DatabaseAccess } from './service';

export type LocalProfile = { readonly name: string };

export interface ProfileRepository {
  read(): Promise<LocalProfile | null>;
  create(input: string): Promise<NameResult>;
  rename(input: string): Promise<NameResult>;
}

const profileId = 1;

export function createProfileRepository(db: DatabaseAccess): ProfileRepository {
  async function read() {
    const row = await db.getFirstAsync<LocalProfile>(
      'SELECT name FROM profile WHERE id = ?',
      [profileId],
    );
    if (row === null) return null;
    const result = validateName(row.name);
    if (result.error) throw new Error('Invalid stored profile');
    return { name: result.name };
  }

  async function write(input: string, operation: 'create' | 'rename') {
    const result = validateName(input);
    if (result.error) return result;

    // A second onboarding submission must never replace a saved name.
    const statement = operation === 'create'
      ? 'INSERT INTO profile (name, id) VALUES (?, ?)'
      : 'UPDATE profile SET name = ? WHERE id = ?';
    const { changes } = await db.runAsync(statement, [result.name, profileId]);
    if (changes !== 1) throw new Error('Profile write failed');
    return result;
  }

  return {
    read,
    create: input => write(input, 'create'),
    rename: input => write(input, 'rename'),
  };
}
