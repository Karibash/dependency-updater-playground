const assert = require('node:assert/strict');
const { test } = require('node:test');

const { newId, isNewer, specVersion, pages, milliseconds, success } = require('../src/index.js');

test('newId returns a version 4 UUID', () => {
  assert.match(newId(), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});

test('isNewer compares versions', () => {
  assert.equal(isNewer('1.2.3', '1.2.0'), true);
  assert.equal(isNewer('1.2.0', '1.2.3'), false);
});

test('specVersion names the specification', () => {
  assert.equal(specVersion(), '2.0.0');
});

test('pages splits a list', () => {
  assert.deepEqual(pages([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('milliseconds reads a duration', () => {
  assert.equal(milliseconds('2h'), 7_200_000);
});

test('success keeps the message', () => {
  assert.match(success('done'), /done/);
});
