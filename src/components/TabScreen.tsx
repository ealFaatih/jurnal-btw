import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import { useTabCopy, type TabId } from '@/i18n/tabs';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { spacing, typography } from '@/theme';

export function TabScreen({ tab }: { tab: TabId }) {
  const { palette } = useAppTheme();
  const { title, description } = useTabCopy()[tab];
  const { width, height } = useWindowDimensions();
  const landscape = width > height && width >= 600;

  return (
    <Screen>
      <View style={[styles.content, landscape && styles.horizontal]}>
        <View style={[styles.artwork, landscape && styles.compactArtwork]} aria-hidden>
          <TabIllustration tab={tab} />
        </View>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>
            {title}
          </Text>
          <Text style={[styles.body, { color: palette.secondaryText }]}>{description}</Text>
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
  body: { ...typography.body, textAlign: 'center' },
});
