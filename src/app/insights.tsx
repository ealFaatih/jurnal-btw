import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Copy, Meter, Panel, Row } from '@/components/Panel';
import { TabScreen, usePreview } from '@/components/TabScreen';
import { useFormatters } from '@/i18n';
import { mondayIndex, monthDates, weekDates } from '@/preview/calendar';
import { sampleDay, sampleStatistics } from '@/preview/samples';
import { useLocalDay } from '@/preview/useLocalDay';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { brand, radius, spacing, typography } from '@/theme';

export default function StatisticsScreen() {
  return (
    <TabScreen tab="insights">
      <Statistics />
    </TabScreen>
  );
}

function Statistics() {
  const { t } = useTranslation();
  const { formatDate, formatWeekday } = useFormatters();
  const preview = usePreview();
  const today = useLocalDay();
  const day = preview ? sampleDay : today;
  const week = weekDates(day);
  const stats = preview ? sampleStatistics : null;

  return (
    <>
      <Panel title={t('stats.daily')}>
        <Streak current={stats?.current} longest={stats?.longest} />
        {!stats && <Copy tone="secondaryText">{t('stats.waiting')}</Copy>}
      </Panel>
      <Panel title={t('stats.activity')}>
        {stats ? stats.activities.map(({ id, current, longest }) => (
          <View key={id} style={styles.entry}>
            <Copy variant="section" tone="active">{t(`today.${id}`)}</Copy>
            <Streak current={current} longest={longest} />
          </View>
        )) : <Copy tone="secondaryText">{t('stats.blank')}</Copy>}
      </Panel>
      <Panel title={t('stats.week')}>
        <Copy variant="caption" tone="secondaryText">{formatDate(week[0])} – {formatDate(week[6])}</Copy>
        {stats ? week.map((date, index) => (
          <View key={date} style={styles.entry} accessible accessibilityLabel={formatDate(date) + ', ' + stats.week[index] + '%'}>
            <Row>
              <Copy>{formatWeekday(date)} {Number(date.slice(-2))}</Copy>
              <Copy variant="section">{stats.week[index]}%</Copy>
            </Row>
            <Meter percent={stats.week[index]} />
          </View>
        )) : <Copy tone="secondaryText">{t('stats.noChart')}</Copy>}
      </Panel>
      <Calendar day={day} />
    </>
  );
}

function Streak({ current, longest }: { current?: number; longest?: number }) {
  const { t } = useTranslation();
  return (
    <View style={styles.metrics}>
      {([['current', current], ['best', longest]] as const).map(([key, value]) => (
        <View key={key} style={styles.metric}>
          <Copy variant="caption" tone="secondaryText">{t(key)}</Copy>
          <Copy variant="section">{value === undefined ? '—' : t('days', { value })}</Copy>
        </View>
      ))}
    </View>
  );
}

const states = ['complete', 'partial', 'missed', 'none'] as const;
type Status = (typeof states)[number];

function sampleStatus(day: number): Status {
  const { complete, partial, missed } = sampleStatistics;
  if (complete.some((d) => d === day)) return 'complete';
  if (partial.some((d) => d === day)) return 'partial';
  if (missed.some((d) => d === day)) return 'missed';
  return 'none';
}

function Calendar({ day }: { day: string }) {
  const { t } = useTranslation();
  const preview = usePreview();
  const { palette } = useAppTheme();
  const { formatMonth, formatDate, formatWeekday } = useFormatters();
  const dates = monthDates(day);
  const { width, fontScale } = useWindowDimensions();
  const compact = (width - 88) / 7 < 34 * fontScale;
  const symbols = { complete: '✓', partial: '◐', missed: '×', none: '–' };

  return (
    <Panel title={t('stats.calendar')}>
      <Copy variant="section" tone="active">{formatMonth(day)}</Copy>
      {!preview && <Copy tone="secondaryText">{t('stats.blank')}</Copy>}
      {!compact && (
        <View style={styles.grid} aria-hidden>
          {weekDates(day).map((date) => (
            <Text key={date} style={[styles.weekday, { color: palette.secondaryText }]}>
              {formatWeekday(date)}
            </Text>
          ))}
        </View>
      )}
      <View style={compact ? styles.entry : styles.grid}>
        {!compact && Array.from({ length: mondayIndex(dates[0]) }, (_, i) => (
          <View key={i} style={styles.slot} aria-hidden />
        ))}
        {dates.map((date, index) => {
          const number = index + 1;
          const status = preview ? sampleStatus(number) : 'none';
          const label = t(`stats.${status}`);
          if (compact) {
            return (
              <View key={date} accessible>
                <Copy>{formatWeekday(date)} {number} · {label}</Copy>
              </View>
            );
          }
          const filled = status === 'complete';
          return (
            <View
              key={date}
              accessible
              accessibilityLabel={formatDate(date) + ', ' + label}
              style={styles.slot}>
              <View style={[styles.date, {
                backgroundColor: filled ? brand.accent : palette.background,
                borderColor: date === day ? palette.active : palette.border,
                borderWidth: date === day ? 2 : 1,
              }]}>
                <Text style={[styles.number, { color: filled ? brand.onAccent : palette.text }]}>
                  {number}
                </Text>
                {preview && (
                  <Text style={[styles.number, { color: filled ? brand.onAccent : palette.active }]}>
                    {symbols[status]}
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </View>
      {preview && !compact && (
        <Row>
          {states.map((state) => (
            <Copy key={state} variant="caption">{symbols[state]} {t(`stats.${state}`)}</Copy>
          ))}
        </Row>
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  metric: { flexBasis: 104, flexGrow: 1, gap: spacing.xs },
  entry: { gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  slot: { width: '14.2857%', padding: 1 },
  weekday: { ...typography.caption, width: '14.2857%', textAlign: 'center' },
  date: { paddingVertical: spacing.xs, alignItems: 'center', borderRadius: radius.sm },
  number: { ...typography.caption, fontWeight: '600' },
});
