import { test } from 'node:test';
import assert from 'node:assert/strict';
import { en } from '../src/i18n/en.ts';
import { uk } from '../src/i18n/uk.ts';

const leaves = (value, path = '') =>
  typeof value === 'string'
    ? [[path, value]]
    : Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`));

test('both dictionaries have the same keys and no empty string', () => {
  assert.deepEqual(leaves(uk).map(([k]) => k), leaves(en).map(([k]) => k));
  for (const [key, text] of [...leaves(en), ...leaves(uk)]) assert.ok(text.trim(), key);
});
