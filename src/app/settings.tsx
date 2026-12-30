import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Screen } from '@/components/Screen';
import { TabIllustration } from '@/components/TabIllustration';
import { useTabCopy } from '@/i18n/tabs';
import { themePreferences, type ThemePreference } from '@/preferences/theme';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { radius, spacing, typography } from '@/theme';

const icons: Record<ThemePreference, string> = {
  light: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  dark: 'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
  system: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h4',
};

export default function SettingsScreen() {
  const { palette, preference, setPreference } = useAppTheme();
  const { title, appearance, options, description } = useTabCopy().settings;
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 360 || fontScale > 1.2;

  return (
    <Screen>
      <View style={styles.content}>
        <View style={[styles.heading, compact && styles.stacked]}>
          <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>
            {title}
          </Text>
          <View style={styles.artwork} aria-hidden>
            <TabIllustration tab="settings" />
          </View>
        </View>
        <Text accessibilityRole="header" style={[typography.section, { color: palette.text }]}>
          {appearance}
        </Text>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={appearance}
          style={[styles.group, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          {themePreferences.map((mode) => {
            const selected = preference === mode;
            const color = selected ? palette.active : palette.secondaryText;
            return (
              <Pressable
                key={mode}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={options[mode]}
                onPress={() => setPreference(mode)}
                style={({ pressed }) => [
                  styles.row,
                  { backgroundColor: selected || pressed ? palette.selectedSurface : palette.surface },
                ]}>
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
                <Text
                  style={[
                    styles.label,
                    { color: selected ? palette.active : palette.text },
                    selected && styles.bold,
                  ]}>
                  {options[mode]}
                </Text>
                <View style={[styles.radio, { borderColor: color }]} aria-hidden>
                  {selected && <View style={[styles.dot, { backgroundColor: color }]} />}
                </View>
              </Pressable>
            );
          })}
        </View>
        <Text style={[typography.caption, { color: palette.secondaryText }]}>{description}</Text>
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
  group: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  label: { ...typography.body, flex: 1 },
  bold: { fontWeight: '700' },
  radio: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 12, height: 12, borderRadius: radius.pill },
});
