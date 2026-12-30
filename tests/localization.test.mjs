import assert from 'node:assert/strict';
import { test } from 'node:test';

import { en } from '../src/i18n/en.ts';
import { createFormatters } from '../src/i18n/format.ts';
import { id } from '../src/i18n/id.ts';
import { resolveLanguage } from '../src/i18n/language.ts';

test('use the primary device language or fall back to English', () => {
  for (const code of ['id', 'id-ID', 'ID_id']) {
    assert.equal(resolveLanguage(code), 'id');
  }
  for (const code of ['en', 'en-GB', 'fr-FR', 'ja', '', null, undefined]) {
    assert.equal(resolveLanguage(code), 'en');
  }
});

test('Indonesian and English provide the same non-empty translation keys', () => {
  function keys(resource) {
    return Object.entries(resource).flatMap(([key, value]) => {
      if (typeof value === 'string') {
        assert(value.trim().length > 0, key);
        return key;
      }
      return keys(value).map((child) => key + '.' + child);
    }).sort();
  }

  assert.deepEqual(keys(id), keys(en));
  assert.deepEqual(id.settings.language.options, { id: 'Bahasa Indonesia', en: 'English' });
  assert.deepEqual(en.settings.language.options, id.settings.language.options);
});

test('calendar dates preserve their day and invalid dates are rejected', () => {
  const indonesia = createFormatters('id');
  const english = createFormatters('en');
  assert.equal(indonesia.formatDate('2024-02-29'), '29 Februari 2024');
  assert.equal(english.formatDate('2024-02-29'), 'February 29, 2024');

  const localDate = new Date(2026, 0, 1, 0, 5);
  assert.equal(indonesia.formatDate(localDate), '1 Januari 2026');
  assert.equal(english.formatDate(localDate), 'January 1, 2026');
  for (const invalid of ['2026-02-29', '2026-04-31', '2026-13-01', '2026-1-1', '']) {
    assert.throws(() => indonesia.formatDate(invalid), RangeError);
  }
});

test('IDR uses whole rupiah and locale grouping for both languages', () => {
  const indonesia = createFormatters('id');
  const english = createFormatters('en');
  assert.match(indonesia.formatIDR(125000), /^Rp\s?125\.000$/);
  assert.match(english.formatIDR(125000), /^IDR\s?125,000$/);
  assert.match(indonesia.formatIDR(0), /^Rp\s?0$/);
  for (const invalid of [-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => english.formatIDR(invalid), RangeError);
  }
});
