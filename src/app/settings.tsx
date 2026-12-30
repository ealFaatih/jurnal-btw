import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Svg, { Path } from 'react-native-svg';

import { PreferenceGroup } from '@/components/PreferenceGroup';
import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import { languages } from '@/i18n/language';
import { useLanguagePreferenceStore } from '@/preferences/language';
import { themePreferences, type ThemePreference } from '@/preferences/theme';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { spacing, typography } from '@/theme';

const icons: Record<ThemePreference, string> = {
  light: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  dark: 'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
  system: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h4',
};

export default function SettingsScreen() {
  const { palette, preference, setPreference } = useAppTheme();
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguagePreferenceStore();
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
        <PreferenceGroup
          title={t('settings.language.title')}
          description={t('settings.language.description')}
          options={languages}
          selected={language}
          onSelect={setLanguage}
          labelFor={(code) => t(`settings.language.options.${code}`)}
        />
        <PreferenceGroup
          title={t('settings.appearance.title')}
          description={t('settings.appearance.description')}
          options={themePreferences}
          selected={preference}
          onSelect={setPreference}
          labelFor={(mode) => t(`settings.appearance.options.${mode}`)}
          renderIcon={(mode, color) => (
            <Svg width={24} height={24} viewBox="0 0 24 24" aria-hidden>
              <Path
                d={icons[mode]}
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Svg>
          )}
        />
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
