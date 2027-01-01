import { createContext, useContext, useState, type PropsWithChildren } from 'react';

import { validateName } from '@/profile/name';

// Phase 5 can restore and persist the profile behind this session interface.
export interface ProfileStore {
  readonly profile: { readonly name: string } | null;
  saveName(input: string): ReturnType<typeof validateName>;
}

const ProfileContext = createContext<ProfileStore | null>(null);

export function ProfileProvider({ children }: PropsWithChildren) {
  const [profile, setProfile] = useState<ProfileStore['profile']>(null);

  function saveName(input: string) {
    const result = validateName(input);
    if (result.name !== undefined) {
      setProfile({ name: result.name });
    }
    return result;
  }

  return <ProfileContext.Provider value={{ profile, saveName }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const store = useContext(ProfileContext);
  if (!store) throw new Error('useProfile requires ProfileProvider');
  return store;
}
