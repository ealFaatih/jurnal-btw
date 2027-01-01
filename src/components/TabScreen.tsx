import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import type { TabId } from '@/i18n';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { useProfile } from '@/providers/ProfileProvider';
import { spacing, typography } from '@/theme';

export function TabScreen({ tab }: { tab: Exclude<TabId, 'settings'> }) {
  const { profile } = useProfile();
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const { width, height, fontScale } = useWindowDimensions();
  const landscape = width > height && width >= 600 && fontScale <= 1.3;

  return (
    <Screen>
      <View style={[styles.content, landscape && styles.horizontal]}>
        <View style={[styles.artwork, landscape && styles.compactArtwork]} aria-hidden>
          <TabIllustration tab={tab} />
        </View>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>
            {t(`tabs.${tab}.title`)}
          </Text>
          {tab === 'today' && profile && (
            <Text style={[styles.greeting, { color: palette.active }]}>
              {t('profile.greeting', { name: profile.name })}
            </Text>
          )}
          <Text style={[styles.body, { color: palette.secondaryText }]}>
            {t(`tabs.${tab}.description`)}
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  horizontal: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
  },
  artwork: { width: '100%', maxWidth: 272, aspectRatio: 280 / 196 },
  compactArtwork: { width: '40%', maxWidth: 216 },
  copy: { flexShrink: 1, maxWidth: 300, gap: spacing.sm },
  title: { ...typography.title, textAlign: 'center' },
  greeting: { ...typography.section, textAlign: 'center' },
  body: { ...typography.body, textAlign: 'center' },
});
