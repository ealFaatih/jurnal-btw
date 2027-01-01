// Use UTC only as a coordinate system for calendar days, never for the device's "today".
export function localDay(now: Date) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shift(day: string, days: number) {
  const value = new Date(day + 'T00:00:00Z');
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function mondayIndex(day: string) {
  return (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7;
}

export function weekDates(day: string) {
  const offset = mondayIndex(day);
  return Array.from({ length: 7 }, (_, index) => shift(day, index - offset));
}

export function monthDates(day: string) {
  const first = day.slice(0, 8) + '01';
  const date = new Date(first + 'T00:00:00Z');
  date.setUTCMonth(date.getUTCMonth() + 1, 0);
  return Array.from({ length: date.getUTCDate() }, (_, index) => shift(first, index));
}
