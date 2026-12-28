import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TabIllustration } from '@/components/TabIllustration';
import { useTabCopy, type TabId } from '@/i18n/tabs';
import { spacing, typography, useAppTheme } from '@/theme';

export function TabScreen({ tab }: { tab: TabId }) {
  const { palette } = useAppTheme();
  const { title, description } = useTabCopy()[tab];
  const { width, height } = useWindowDimensions();
  const landscape = width > height && width >= 600;

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.screen, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[typography.brand, { color: palette.active }]}>Jurnal Btw</Text>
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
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
