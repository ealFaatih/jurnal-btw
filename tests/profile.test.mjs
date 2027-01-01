import assert from 'node:assert/strict';
import { test } from 'node:test';

import { maxNameLength, validateName } from '../src/profile/name.ts';

test('reject blank names including Unicode spaces and zero-width spaces', () => {
  for (const input of ['', '   ', '\t\n', '\u00a0\u3000', ' \u200b ']) {
    assert.deepEqual(validateName(input), { error: 'required' });
  }
});

test('trim the edges and preserve internal spaces, scripts and punctuation', () => {
  const name = 'Orbit  星-7 🌙';
  assert.deepEqual(validateName(' \u3000' + name + '  '), { name });
});

test('apply the limit after trimming and count supplementary characters once', () => {
  const name = '🌙'.repeat(maxNameLength);
  assert.deepEqual(validateName(' ' + name + ' '), { name });
  assert.deepEqual(validateName(name + 'A'), { error: 'tooLong' });
});
