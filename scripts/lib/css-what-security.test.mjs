import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, stringify } from 'css-what';

test('css-what parses and serializes deeply nested selectors without exhausting the stack', () => {
  const depth = 7000;
  const selector = ':not('.repeat(depth) + 'a' + ')'.repeat(depth);
  assert.equal(stringify(parse(selector)), selector);
});

test('css-what preserves escaping for CSS structural delimiters', () => {
  const selector = '.scope\\{\\} body';
  const serialized = stringify(parse(selector));
  assert.notEqual(serialized, '.scope{} body');
  assert.ok(serialized.includes('\\{'));
  assert.throws(() => parse('.scope }body{color:red}x'));
});
