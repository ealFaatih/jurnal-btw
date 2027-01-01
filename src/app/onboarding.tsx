import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { AppPreferences } from '@/components/AppPreferences';
import { ProfileForm } from '@/components/ProfileForm';
import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { spacing, typography } from '@/theme';

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const { palette } = useAppTheme();

  return (
    <Screen standalone>
      <View style={styles.content}>
        <View style={styles.artwork} aria-hidden>
          <TabIllustration tab="today" />
        </View>
        <Text accessibilityRole="header" style={[typography.title, { color: palette.text }]}>
          {t('profile.welcome')}
        </Text>
        <Text style={[typography.body, { color: palette.secondaryText }]}>
          {t('profile.session')}
        </Text>
        <ProfileForm>
          <AppPreferences />
        </ProfileForm>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  artwork: { width: 128, aspectRatio: 280 / 196, alignSelf: 'center' },
});
