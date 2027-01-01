import { useState, type PropsWithChildren, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { usePreview } from '@/components/TabScreen';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { radius, spacing, typography } from '@/theme';

type CopyProps = {
  children: ReactNode;
  variant?: 'body' | 'section' | 'caption' | 'title';
  tone?: 'text' | 'active' | 'secondaryText';
};

export function Copy({ children, variant = 'body', tone = 'text' }: CopyProps) {
  const { palette } = useAppTheme();
  return <Text style={[typography[variant], { color: palette[tone] }]}>{children}</Text>;
}

export function Panel({ title, children }: PropsWithChildren<{ title: string }>) {
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const preview = usePreview();
  return (
    <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <View style={styles.row}>
        <Text accessibilityRole="header" style={[typography.section, { color: palette.text }]}>
          {title}
        </Text>
        {preview && (
          <Text style={[styles.tag, { color: palette.active, backgroundColor: palette.selectedSurface }]}>
            {t('preview')}
          </Text>
        )}
      </View>
      {children}
    </View>
  );
}

type DisclosureProps = PropsWithChildren<{ label: string; summary: ReactNode }>;

export function Disclosure({ label, summary, children }: DisclosureProps) {
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const action = t(open ? 'closeDetails' : 'details');

  return (
    <View style={styles.entry}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={[label, action].join(', ')}
        onPress={() => setOpen(!open)}
        style={({ pressed }) => [
          styles.summary,
          { backgroundColor: pressed || open ? palette.selectedSurface : palette.background },
        ]}>
        {summary}
        <Copy variant="caption" tone="active">{action}</Copy>
      </Pressable>
      {open && (
        <View accessibilityLiveRegion="polite">
          {children}
        </View>
      )}
    </View>
  );
}

export function Planned({ title }: { title: string }) {
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityState={{ disabled: true }}
      accessibilityLabel={title + ', ' + t('later')}
      style={[styles.row, styles.planned, { borderColor: palette.border }]}>
      <Copy variant="section" tone="secondaryText">{title}</Copy>
      <Copy variant="caption" tone="secondaryText">{t('later')}</Copy>
    </View>
  );
}

export function Row({ children }: PropsWithChildren) {
  return <View style={styles.row}>{children}</View>;
}

export function Meter({ percent }: { percent: number }) {
  const { palette } = useAppTheme();
  return (
    <View aria-hidden style={[styles.track, { backgroundColor: palette.border }]}>
      <View style={[styles.fill, { backgroundColor: palette.active, width: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  entry: { gap: spacing.sm },
  summary: { padding: spacing.md, gap: spacing.sm, borderRadius: radius.md, minHeight: 48 },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    ...typography.caption,
    borderRadius: radius.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    fontWeight: '600',
  },
  planned: {
    padding: spacing.md,
    minHeight: 56,
    borderWidth: 1,
    borderRadius: radius.md,
    borderStyle: 'dashed',
  },
  track: { height: 10, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
