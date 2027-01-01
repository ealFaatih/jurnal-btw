// Deliberately fixed layout examples. Never read a profile or write to a store here.
export const sampleDay = '2026-02-22';
export const sampleProgress = { done: 2, total: 3, percent: 67 } as const;
export const sampleTasks = [
  { id: 'stretch', time: '07:00', done: true },
  { id: 'read', time: '16:00', done: true },
  { id: 'sketch', time: '20:00', done: false },
] as const;

export const sampleJournal = [
  {
    date: sampleDay,
    entries: [
      { id: 'lunar', category: 'idea', recorded: '2026-02-22T13:15:00Z' },
      { id: 'garden', category: 'experience', recorded: '2026-02-22T08:30:00Z' },
    ],
  },
  {
    date: '2026-02-20',
    entries: [{ id: 'kite', category: 'event', recorded: '2026-02-21T06:00:00Z' }],
  },
] as const;

export const periods = ['day', 'week', 'month', 'year'] as const;
export type Period = (typeof periods)[number];

const day = [
  { date: sampleDay, category: 'food', note: 'lunch', amount: 30000 },
  { date: sampleDay, category: 'travel', note: 'bus', amount: 10000 },
] as const;
const week = [...day, { date: '2026-02-16', category: 'tools', note: 'paper', amount: 40000 }] as const;
const month = [...week, { date: '2026-02-03', category: 'food', note: 'fruit', amount: 20000 }] as const;
const year = [...month, { date: '2026-01-15', category: 'travel', note: 'train', amount: 60000 }] as const;

// Precomposed snapshots keep the chart and list together until real reports exist.
export const sampleReports = {
  day: { total: 40000, categories: { food: 30000, travel: 10000 }, transactions: day },
  week: { total: 80000, categories: { tools: 40000, food: 30000, travel: 10000 }, transactions: week },
  month: { total: 100000, categories: { food: 50000, tools: 40000, travel: 10000 }, transactions: month },
  year: { total: 160000, categories: { travel: 70000, food: 50000, tools: 40000 }, transactions: year },
} as const;

export const sampleStatistics = {
  current: 3,
  longest: 6,
  activities: [
    { id: 'stretch', current: 4, longest: 8 },
    { id: 'read', current: 6, longest: 10 },
    { id: 'sketch', current: 3, longest: 5 },
  ],
  week: [100, 67, 0, 100, 100, 100, 67],
  complete: [2, 3, 4, 5, 6, 7, 11, 12, 16, 19, 20, 21],
  partial: [9, 13, 17, 22],
  missed: [8, 10, 18],
} as const;
