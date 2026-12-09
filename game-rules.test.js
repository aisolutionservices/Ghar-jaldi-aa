import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_NAMES, normalizeNames, DIFFICULTIES, pickDifficulty } from './game-rules.js';

test('uses the requested default character and parent names', () => {
  assert.deepEqual(normalizeNames({}), DEFAULT_NAMES);
});

test('trims custom names and fills only blank fields with defaults', () => {
  assert.deepEqual(normalizeNames({ runner: '  Aarav ', mother: '', father: ' Raj ' }), {
    runner: 'Aarav', mother: 'Mummy', father: 'Raj'
  });
});

test('offers exactly Easy and Hard difficulty modes', () => {
  assert.deepEqual(Object.keys(DIFFICULTIES), ['easy', 'hard']);
});

test('unknown difficulty safely falls back to Easy', () => {
  assert.equal(pickDifficulty('normal').id, 'easy');
  assert.equal(pickDifficulty('hard').id, 'hard');
});
