import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Copy, Meter, Panel, Planned, Row } from '@/components/Panel';
import { TabScreen, usePreview } from '@/components/TabScreen';
import { useFormatters } from '@/i18n';
import { weekDates } from '@/preview/calendar';
import { periods, sampleDay, sampleReports, type Period } from '@/preview/samples';
import { useLocalDay } from '@/preview/useLocalDay';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { brand, radius, spacing, typography } from '@/theme';

export default function FinanceScreen() {
  const { t } = useTranslation();
  return (
    <TabScreen tab="finance">
      <Report />
      <Planned title={t('finance.add')} />
    </TabScreen>
  );
}

function Report() {
  const preview = usePreview();
  const [period, setPeriod] = useState<Period>('month');
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const { formatDate, formatMonth, formatIDR } = useFormatters();
  const today = useLocalDay();
  const date = preview ? sampleDay : today;
  const week = weekDates(date);
  const range = {
    day: formatDate(date),
    week: formatDate(week[0]) + ' – ' + formatDate(week[6]),
    month: formatMonth(date),
    year: date.slice(0, 4),
  };
  const report = preview ? sampleReports[period] : null;

  return (
    <>
      <View accessibilityRole="radiogroup" accessibilityLabel={t('finance.period')} style={styles.filters}>
        {periods.map((key) => {
          const checked = key === period;
          return (
            <Pressable
              key={key}
              accessibilityRole="radio"
              accessibilityState={{ checked }}
              accessibilityLabel={t(`finance.${key}`)}
              onPress={() => setPeriod(key)}
              style={[styles.filter, {
                backgroundColor: checked ? brand.accent : palette.surface,
                borderColor: checked ? palette.active : palette.border,
              }]}>
              <Text style={[styles.label, { color: checked ? brand.onAccent : palette.text }]}>
                {t(`finance.${key}`)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Panel title={t('finance.total')}>
        <View accessibilityLiveRegion="polite" accessible>
          <Copy tone="secondaryText">{range[period]}</Copy>
          <Copy variant="title" tone="active">{formatIDR(report?.total ?? 0)}</Copy>
        </View>
      </Panel>
      <Panel title={t('finance.distribution')}>
        {report ? Object.entries(report.categories).map(([key, amount]) => {
          const category = key as keyof typeof sampleReports.year.categories;
          const percent = amount / report.total * 100;
          return (
            <View key={category} style={styles.group}>
              <Row>
                <Copy>{t(`finance.${category}`)}</Copy>
                <Copy variant="section">{formatIDR(amount)}</Copy>
              </Row>
              <Meter percent={percent} />
            </View>
          );
        }) : <Copy tone="secondaryText">{t('finance.noChart')}</Copy>}
      </Panel>
      <Panel title={t('finance.history')}>
        {report ? report.transactions.map(({ date, category, note, amount }) => (
          <View key={note} accessible style={styles.group}>
            <Row>
              <Copy>{t(`finance.${note}`)}</Copy>
              <Copy variant="section">{formatIDR(amount)}</Copy>
            </Row>
            <Copy variant="caption" tone="secondaryText">
              {formatDate(date)} · {t(`finance.${category}`)}
            </Copy>
          </View>
        )) : <Copy tone="secondaryText">{t('finance.empty')}</Copy>}
      </Panel>
    </>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  filter: {
    minHeight: 48,
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  label: { ...typography.body, textAlign: 'center', fontWeight: '600' },
  group: { gap: spacing.sm },
});
