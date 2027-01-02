import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';
import { createProfileRepository } from '@/database/profileRepository';
import { getDatabase, UnsupportedDatabaseVersion } from '@/database/service';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { brand, radius, spacing, typography } from '@/theme';

async function loadProfile() {
  const repository = createProfileRepository(await getDatabase());
  return { repository, initialProfile: await repository.read() };
}

type LoadedProfile = Awaited<ReturnType<typeof loadProfile>>;
type Status = 'loading' | 'unsupported' | 'failed' | LoadedProfile;

export function DatabaseGate({ children }: { children: (data: LoadedProfile) => ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const { palette } = useAppTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (status !== 'loading') return;
    let active = true;
    loadProfile().then(
      data => {
        if (active) setStatus(data);
      },
      error => {
        if (active) setStatus(error instanceof UnsupportedDatabaseVersion ? 'unsupported' : 'failed');
      },
    );
    return () => {
      active = false;
    };
  }, [status]);

  if (typeof status === 'object') return children(status);

  return (
    <Screen standalone>
      <View style={styles.content}>
        {status === 'loading' && <ActivityIndicator color={palette.active} />}
        <Text accessibilityLiveRegion="polite" style={[typography.body, { color: palette.text }]}>
          {t(`database.${status}`)}
        </Text>
        {status === 'failed' && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setStatus('loading')}
            style={({ pressed }) => [styles.button, { opacity: pressed ? 0.85 : 1 }]}>
            <Text style={styles.label}>{t('database.retry')}</Text>
          </Pressable>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', gap: spacing.md, paddingVertical: spacing.lg },
  button: { padding: spacing.md, backgroundColor: brand.primary, borderRadius: radius.md },
  label: { ...typography.section, color: brand.onPrimary, textAlign: 'center' },
});
