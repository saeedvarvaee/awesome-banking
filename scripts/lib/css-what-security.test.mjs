import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, stringify } from 'css-what';
import { selectAll } from 'css-select';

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


test('css-select 6 remains compatible with the patched css-what parser', () => {
  const root = { type: 'root', name: 'root', children: [], parent: null, prev: null, next: null };
  const container = { type: 'tag', name: 'div', attribs: { class: 'container' }, children: [], parent: root, prev: null, next: null };
  const target = { type: 'tag', name: 'span', attribs: { class: 'target' }, children: [], parent: container, prev: null, next: null };
  container.children.push(target);
  root.children.push(container);

  const selected = selectAll('div:not(:is(.disabled, .blocked)) > span.target', root);
  assert.deepEqual(selected, [target]);
});
