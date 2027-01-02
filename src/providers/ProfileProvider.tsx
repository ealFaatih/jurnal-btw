import { createContext, useContext, useRef, useState, type PropsWithChildren } from 'react';

import type { LocalProfile, ProfileRepository } from '@/database/profileRepository';
import type { NameResult } from '@/profile/name';

export interface ProfileStore {
  readonly profile: LocalProfile | null;
  readonly saving: boolean;
  saveName(input: string): Promise<NameResult | { error: 'saveFailed' } | undefined>;
}

const ProfileContext = createContext<ProfileStore | null>(null);

type Props = PropsWithChildren<{
  repository: ProfileRepository;
  initialProfile: LocalProfile | null;
}>;

export function ProfileProvider({ children, repository, initialProfile }: Props) {
  const [profile, setProfile] = useState(initialProfile);
  const [saving, setSaving] = useState(false);
  const writing = useRef(false);

  const saveName: ProfileStore['saveName'] = async input => {
    // Keyboard submit and a tap can arrive before the disabled button renders.
    if (writing.current) return;
    writing.current = true;
    setSaving(true);
    try {
      const result = await (profile ? repository.rename(input) : repository.create(input));
      if (!result.error) setProfile({ name: result.name });
      return result;
    } catch {
      return { error: 'saveFailed' };
    } finally {
      writing.current = false;
      setSaving(false);
    }
  };

  return <ProfileContext.Provider value={{ profile, saving, saveName }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const store = useContext(ProfileContext);
  if (!store) throw new Error('useProfile requires ProfileProvider');
  return store;
}
