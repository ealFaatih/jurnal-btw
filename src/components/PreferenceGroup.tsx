import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/providers/AppThemeProvider';
import { radius, spacing, typography } from '@/theme';

type PreferenceGroupProps<T extends string> = {
  title: string;
  description: string;
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  labelFor: (value: T) => string;
  renderIcon?: (value: T, color: string) => ReactNode;
};

export function PreferenceGroup<T extends string>({
  title,
  description,
  options,
  selected,
  onSelect,
  labelFor,
  renderIcon,
}: PreferenceGroupProps<T>) {
  const { palette } = useAppTheme();

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[typography.section, { color: palette.text }]}>
        {title}
      </Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={title}
        style={[styles.group, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        {options.map((option) => {
          const checked = selected === option;
          const color = checked ? palette.active : palette.secondaryText;
          const label = labelFor(option);
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked }}
              accessibilityLabel={label}
              onPress={() => onSelect(option)}
              style={({ pressed }) => [
                styles.row,
                { backgroundColor: checked || pressed ? palette.selectedSurface : palette.surface },
              ]}>
              {renderIcon?.(option, color)}
              <Text
                style={[
                  styles.label,
                  { color: checked ? palette.active : palette.text },
                  checked && styles.bold,
                ]}>
                {label}
              </Text>
              <View style={[styles.radio, { borderColor: color }]} aria-hidden>
                {checked && <View style={[styles.dot, { backgroundColor: color }]} />}
              </View>
            </Pressable>
          );
        })}
      </View>
      <Text style={[typography.caption, { color: palette.secondaryText }]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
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
