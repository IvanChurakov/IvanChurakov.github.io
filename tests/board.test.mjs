import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moveCard } from '../src/demo/board.ts';

const board = { new: [{ id: 'a' }, { id: 'b' }], active: [{ id: 'c' }], done: [] };
const ids = (b) => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.map((c) => c.id).join('')]));

test('moves a card between columns', () => {
  assert.deepEqual(ids(moveCard(board, 'a', 'active', 0)), { new: 'b', active: 'ac', done: '' });
});
test('reorders within a column', () => {
  assert.equal(ids(moveCard(board, 'a', 'new', 1)).new, 'ba');
});
test('clamps the index', () => {
  assert.equal(ids(moveCard(board, 'a', 'active', 99)).active, 'ca');
  assert.equal(ids(moveCard(board, 'b', 'new', -5)).new, 'ba');
});
test('unknown card leaves the board unchanged', () => {
  assert.equal(moveCard(board, 'zz', 'done', 0), board);
});
