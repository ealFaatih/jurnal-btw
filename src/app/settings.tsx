import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { expo } from '../../app.json';
import { AppPreferences } from '@/components/AppPreferences';
import { Copy, Panel, Planned } from '@/components/Panel';
import { ProfileForm } from '@/components/ProfileForm';
import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { spacing, typography } from '@/theme';

export default function SettingsScreen() {
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 360 || fontScale > 1.2;

  return (
    <Screen>
      <View style={styles.content}>
        <View style={[styles.heading, compact && styles.stacked]}>
          <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>
            {t('tabs.settings.title')}
          </Text>
          <View style={styles.artwork} aria-hidden>
            <TabIllustration tab="settings" />
          </View>
        </View>
        <ProfileForm />
        <AppPreferences />
        <Panel title={t('more.notifications')}>
          <Planned title={t('more.reminders')} />
        </Panel>
        <Panel title={t('more.data')}>
          <Planned title={t('more.backup')} />
          <Planned title={t('more.restore')} />
        </Panel>
        <Panel title={t('more.about')}>
          <Copy variant="section">{expo.name}</Copy>
          <Copy tone="secondaryText">{t('more.version', { version: expo.version })}</Copy>
          <Copy>{t('more.session')}</Copy>
        </Panel>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  stacked: { flexDirection: 'column-reverse', alignItems: 'flex-start' },
  title: { ...typography.title, flexShrink: 1 },
  artwork: { width: 112, aspectRatio: 280 / 196 },
});
