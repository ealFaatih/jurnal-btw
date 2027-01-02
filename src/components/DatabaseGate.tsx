import { useEffect, useState, type PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';
import { getDatabase, UnsupportedDatabaseVersion } from '@/database/service';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { brand, radius, spacing, typography } from '@/theme';

type Status = 'loading' | 'ready' | 'unsupported' | 'failed';

export function DatabaseGate({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<Status>('loading');
  const { palette } = useAppTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (status !== 'loading') return;
    let active = true;
    getDatabase().then(
      () => {
        if (active) setStatus('ready');
      },
      error => {
        if (active) setStatus(error instanceof UnsupportedDatabaseVersion ? 'unsupported' : 'failed');
      },
    );
    return () => {
      active = false;
    };
  }, [status]);

  if (status === 'ready') return children;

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
