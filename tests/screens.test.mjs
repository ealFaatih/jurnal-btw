import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createFormatters } from '../src/i18n/format.ts';
import { localDay, mondayIndex, weekDates, monthDates } from '../src/preview/calendar.ts';
import {
  periods,
  sampleDay,
  sampleJournal,
  sampleProgress,
  sampleReports,
  sampleStatistics,
  sampleTasks,
} from '../src/preview/samples.ts';

test('use device dates and Monday through Sunday across year boundaries', () => {
  assert.equal(localDay(new Date(2026, 0, 1, 0, 1)), '2026-01-01');
  assert.equal(localDay(new Date(2026, 11, 31, 23, 59)), '2026-12-31');
  const dates = weekDates('2026-01-04');
  assert.equal(dates.length, 7);
  assert.equal(dates[0], '2025-12-29');
  assert.equal(dates[6], '2026-01-04');
  assert.deepEqual(weekDates('2025-12-29'), dates);
  assert.equal(mondayIndex(dates[0]), 0);
  assert.equal(mondayIndex(dates[6]), 6);
});

test('format month and weekday labels independently of the device zone and recording times locally', () => {
  const id = createFormatters('id');
  const en = createFormatters('en');
  assert.equal(id.formatMonth('2024-02-29'), 'Februari 2024');
  assert.equal(en.formatMonth('2024-02-29'), 'February 2024');
  assert.equal(en.formatWeekday('2024-02-29'), 'Thu');
  const local = new Date(2026, 0, 1, 0, 5);
  assert(en.formatRecorded(local.toISOString()).includes(en.formatDate(local)));
});

test('calendar handles leap years, short months and December rollover', () => {
  assert.equal(monthDates('2024-02-01').at(-1), '2024-02-29');
  assert.equal(monthDates('2025-02-01').length, 28);
  assert.equal(monthDates('2026-04-30').length, 30);
  assert.equal(monthDates('2026-12-20').at(-1), '2026-12-31');
});

test('sample expense ranges, category charts and integer totals agree', () => {
  const dates = weekDates(sampleDay);
  for (const period of periods) {
    const { transactions, categories, total } = sampleReports[period];
    const amounts = {};
    for (const { date, category, amount } of transactions) {
      assert(Number.isSafeInteger(amount) && amount > 0);
      assert(date <= sampleDay);
      if (period === 'day') assert.equal(date, sampleDay);
      if (period === 'week') assert(dates.includes(date));
      if (period === 'month') assert.equal(date.slice(0, 7), sampleDay.slice(0, 7));
      assert.equal(date.slice(0, 4), sampleDay.slice(0, 4));
      amounts[category] = (amounts[category] ?? 0) + amount;
    }
    assert.deepEqual(amounts, categories);
    assert.equal(Object.values(amounts).reduce((sum, n) => sum + n, 0), total);
  }
});

test('sample progress agrees with the checklist, weekly chart and calendar', () => {
  assert.equal(sampleTasks.length, sampleProgress.total);
  assert.equal(sampleTasks.filter(task => task.done).length, sampleProgress.done);
  assert.equal(sampleProgress.percent, sampleStatistics.week.at(-1));
  assert.equal(sampleStatistics.week.length, 7);
  for (const [i, date] of weekDates(sampleDay).entries()) {
    const day = Number(date.slice(-2));
    const percent = sampleStatistics.week[i];
    const status = percent === 100 ? 'complete' : percent ? 'partial' : 'missed';
    assert(sampleStatistics[status].includes(day));
  }
});

test('journal samples include same-day entries and distinct event and recording dates', () => {
  const entries = sampleJournal.flatMap(group => group.entries);
  assert(sampleJournal[0].entries.length > 1);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  assert(sampleJournal.some(group => group.entries.some(entry => !entry.recorded.startsWith(group.date))));
});
