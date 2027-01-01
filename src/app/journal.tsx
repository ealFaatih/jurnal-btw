import { useTranslation } from 'react-i18next';

import { Copy, Disclosure, Panel, Planned, Row } from '@/components/Panel';
import { TabScreen, usePreview } from '@/components/TabScreen';
import { useFormatters } from '@/i18n';
import { sampleJournal } from '@/preview/samples';

export default function JournalScreen() {
  const { t } = useTranslation();
  return (
    <TabScreen tab="journal">
      <Planned title={t('journal.add')} />
      <Entries />
    </TabScreen>
  );
}

function Entries() {
  const { t } = useTranslation();
  const { formatDate } = useFormatters();
  const preview = usePreview();
  if (!preview) {
    return (
      <Panel title={t('journal.byDay')}>
        <Copy tone="secondaryText">{t('journal.empty')}</Copy>
      </Panel>
    );
  }

  return sampleJournal.map(({ date, entries }) => (
    <Panel key={date} title={formatDate(date)}>
      {entries.map((entry) => <Entry key={entry.id} entry={entry} />)}
    </Panel>
  ));
}

type SampleEntry = (typeof sampleJournal)[number]['entries'][number];

function Entry({ entry }: { entry: SampleEntry }) {
  const { t } = useTranslation();
  const { formatRecorded } = useFormatters();
  const title = t(`journal.${entry.id}.title`);
  const category = t(`journal.${entry.category}`);
  const recorded = t('journal.recorded', { stamp: formatRecorded(entry.recorded) });

  return (
    <Disclosure
      label={[title, category, recorded].join(', ')}
      summary={
        <>
          <Row>
            <Copy variant="caption" tone="active">{category}</Copy>
            <Copy variant="caption" tone="secondaryText">{recorded}</Copy>
          </Row>
          <Copy variant="section">{title}</Copy>
        </>
      }>
      <Copy>{t(`journal.${entry.id}.body`)}</Copy>
    </Disclosure>
  );
}
