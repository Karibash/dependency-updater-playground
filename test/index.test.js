const assert = require('node:assert/strict');
const { test } = require('node:test');

const { newId, isNewer, specVersion, pages, milliseconds, success, warning, styles, isName, help } = require('../src/index.js');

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

test('warning keeps the message', () => {
  assert.match(warning('careful'), /careful/);
});

test('styles lists every style', () => {
  assert.deepEqual(styles(), [
    'bgBlack', 'bgBlackBright', 'bgBlue', 'bgBlueBright',
    'bgCyan', 'bgCyanBright', 'bgGreen', 'bgGreenBright',
    'bgMagenta', 'bgMagentaBright', 'bgRed', 'bgRedBright',
    'bgWhite', 'bgWhiteBright', 'bgYellow', 'bgYellowBright',
    'black', 'blackBright', 'blue', 'blueBright',
    'bold', 'cyan', 'cyanBright', 'dim',
    'gray', 'green', 'greenBright', 'hidden',
    'inverse', 'italic', 'magenta', 'magentaBright',
    'red', 'redBright', 'reset', 'strikethrough',
    'underline', 'white', 'whiteBright', 'yellow',
    'yellowBright',
  ]);
});

test('isName accepts a name of three characters or more', () => {
  assert.equal(isName('abc'), true);
});

test('isName rejects a name that is too short, and what is not a string', () => {
  assert.equal(isName('ab'), false);
  assert.equal(isName(42), false);
});

test('help turns Markdown into HTML', () => {
  assert.match(help('# Usage'), /<h1[^>]*>Usage<\/h1>/);
});

test('messages reads the configuration of a page', () => {
  const { messages } = require('../src/ui.js');
  assert.deepEqual(messages('messages:\n  - hello\n'), ['hello']);
});
