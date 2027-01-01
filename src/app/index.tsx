import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Svg, { Circle, Path } from 'react-native-svg';

import { Copy, Disclosure, Panel, Planned, Row } from '@/components/Panel';
import { TabScreen, usePreview } from '@/components/TabScreen';
import { useFormatters } from '@/i18n';
import { sampleDay, sampleProgress, sampleStatistics, sampleTasks } from '@/preview/samples';
import { useLocalDay } from '@/preview/useLocalDay';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { useProfile } from '@/providers/ProfileProvider';
import { brand, radius, spacing, typography } from '@/theme';

export default function TodayScreen() {
  const { profile } = useProfile();
  const { t } = useTranslation();
  const { formatDate } = useFormatters();
  const day = useLocalDay();

  return (
    <TabScreen tab="today" intro={
      <View style={styles.intro}>
        <Copy variant="section">{t('profile.greeting', { name: profile?.name })}</Copy>
        <Copy tone="secondaryText">{formatDate(day)}</Copy>
      </View>
    }>
      <DailyProgress />
      <Checklist />
      <Routines />
    </TabScreen>
  );
}

function DailyProgress() {
  const { t } = useTranslation();
  const preview = usePreview();
  const { fontScale } = useWindowDimensions();
  const diameter = Math.max(96, Math.ceil(92 * fontScale));
  const percent = sampleProgress.percent + '%';
  const { formatDate } = useFormatters();
  const { palette } = useAppTheme();

  return (
    <View style={styles.hero}>
      <View style={styles.summary}>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={styles.heading}>{t('today.progress')}</Text>
          <Text style={styles.description}>
            {preview ? t('today.count', sampleProgress) : t('today.blank')}
          </Text>
          {preview && <Text style={styles.description}>{t('preview')} · {formatDate(sampleDay)}</Text>}
        </View>
        <View style={[styles.ring, { width: diameter }]} accessible accessibilityLabel={preview ? percent : t('stats.waiting')}>
          <Svg width="100%" height="100%" viewBox="0 0 100 100" style={StyleSheet.absoluteFill} aria-hidden>
            <Circle cx={50} cy={50} r={43} fill="none" stroke={palette.detail} strokeWidth={8} />
            {preview && (
              <Circle
                cx={50} cy={50} r={43} stroke={brand.accent} strokeWidth={8} strokeLinecap="round"
                strokeDasharray={[180, 271]} transform="rotate(-90 50 50)" fill="none"
              />
            )}
          </Svg>
          <Text style={styles.percent}>{preview ? percent : '—'}</Text>
        </View>
      </View>
      <View style={styles.streak}>
        <Text style={styles.description}>{t('today.streak')}</Text>
        <Text style={styles.value}>
          {preview ? t('days', { value: sampleStatistics.current }) : t('today.waiting')}
        </Text>
      </View>
    </View>
  );
}

function Routines() {
  const { t } = useTranslation();
  const preview = usePreview();
  const title = t('today.manage');

  return (
    <Disclosure label={title} summary={<Copy variant="section">{title}</Copy>}>
      <Panel title={t('today.schedule')}>
        {preview ? sampleTasks.map(({ id, time }) => (
          <Row key={id}>
            <Copy>{t(`today.${id}`)}</Copy>
            <Copy variant="caption" tone="secondaryText">{t('today.everyDay', { time })}</Copy>
          </Row>
        )) : <Copy tone="secondaryText">{t('today.empty')}</Copy>}
        <Planned title={t('today.add')} />
      </Panel>
    </Disclosure>
  );
}

function Checklist() {
  const { t } = useTranslation();
  const { palette } = useAppTheme();
  const preview = usePreview();
  return (
    <Panel title={t('today.tasks')}>
      {preview ? (
        <>
          <Copy variant="caption" tone="secondaryText">{t('today.readonly')}</Copy>
          {sampleTasks.map(({ id, done }) => (
            <View
              key={id}
              accessible
              accessibilityRole="checkbox"
              accessibilityLabel={t(`today.${id}`)}
              accessibilityState={{ checked: done, disabled: true }}
              style={styles.task}>
              <View
                aria-hidden
                style={[styles.box, {
                  backgroundColor: done ? brand.accent : palette.surface,
                  borderColor: done ? brand.onAccent : palette.secondaryText,
                }]}>
                {done && (
                  <Svg width={20} height={20} viewBox="0 0 24 24">
                    <Path d="M5 12l4 4L19 6" fill="none" stroke={brand.onAccent} strokeWidth={3} />
                  </Svg>
                )}
              </View>
              <View style={styles.copy}>
                <Copy>{t(`today.${id}`)}</Copy>
                <Copy variant="caption" tone="secondaryText">{t(done ? 'done' : 'pending')}</Copy>
              </View>
            </View>
          ))}
        </>
      ) : <Copy tone="secondaryText">{t('today.empty')}</Copy>}
    </Panel>
  );
}

const styles = StyleSheet.create({
  intro: { gap: spacing.xs },
  hero: { backgroundColor: brand.primary, borderRadius: radius.lg, padding: spacing.md, gap: spacing.md },
  summary: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.md },
  copy: { gap: spacing.xs, flexGrow: 1, flexBasis: 140 },
  heading: { ...typography.section, color: brand.onPrimary },
  description: { ...typography.body, color: brand.onPrimary },
  value: { ...typography.section, color: brand.accent },
  ring: { maxWidth: '100%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  percent: { ...typography.section, color: brand.onPrimary, textAlign: 'center' },
  streak: { borderTopWidth: 1, borderTopColor: brand.onPrimary, paddingTop: spacing.md, gap: spacing.xs },
  task: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  box: { width: 28, height: 28, borderRadius: radius.sm, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
