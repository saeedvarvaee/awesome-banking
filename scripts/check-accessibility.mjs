import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve('dist');
const locales = (await loadLocaleRegistry()).map((locale) => locale.code);
const failures = [];
const warnings = [];
const totals = {
  documents: 0,
  images: 0,
  namedImages: 0,
  controls: 0,
  namedControls: 0,
  links: 0,
  namedLinks: 0,
  duplicateIds: 0,
  missingLandmarks: 0,
  missingViewport: 0,
};

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(file);
  }
  return files;
}

function attributes(tag) {
  const result = {};
  const source = tag.replace(/^<[^\s>]+/, '').replace(/\/?>$/, '');
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (const match of source.matchAll(pattern)) {
    result[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return result;
}

function textContent(markup) {
  return markup
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function hasName(attrs, inner = '') {
  return Boolean(
    attrs['aria-label']?.trim() ||
    attrs['aria-labelledby']?.trim() ||
    attrs.title?.trim() ||
    textContent(inner)
  );
}

function report(file, message, severity = 'error') {
  const relative = path.relative(root, file).split(path.sep).join('/');
  (severity === 'error' ? failures : warnings).push(relative + ': ' + message);
}

const htmlFiles = await walk(root);
if (!htmlFiles.length) {
  console.error('Accessibility HTML audit: no generated HTML files found in dist/.');
  process.exit(1);
}

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  totals.documents += 1;

  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0];
  const htmlAttrs = htmlTag ? attributes(htmlTag) : {};
  if (!htmlTag) report(file, 'missing <html> document element');
  if (!htmlAttrs.lang?.trim()) report(file, 'missing document language (html[lang])');
  if (!htmlAttrs.dir?.trim()) report(file, 'missing explicit document direction (html[dir])');

  const viewport = html.match(/<meta\b[^>]*name=["']viewport["'][^>]*>/i)?.[0];
  if (!viewport || !/width\s*=\s*device-width/i.test(attributes(viewport).content ?? '')) {
    totals.missingViewport += 1;
    report(file, 'missing responsive viewport meta with width=device-width');
  }

  const ids = new Set();
  for (const match of html.matchAll(/<([a-z][\w:-]*)\b[^>]*>/gi)) {
    const tag = match[0];
    const name = match[1].toLowerCase();
    const attrs = attributes(tag);
    if (attrs.id) {
      if (ids.has(attrs.id)) {
        totals.duplicateIds += 1;
        report(file, 'duplicate id="' + attrs.id + '"');
      }
      ids.add(attrs.id);
    }
  }

  const labels = [...html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label\s*>/gi)]
    .map(match => ({ attrs: attributes('<label ' + match[1] + '>'), text: textContent(match[2]), start: match.index, end: match.index + match[0].length }));
  const labelFor = new Set(labels.map(label => label.attrs.for).filter(Boolean));
  const controls = [...html.matchAll(/<(input|select|textarea)\b[^>]*>/gi)];
  for (const match of controls) {
    const tag = match[0];
    const name = match[1].toLowerCase();
    const attrs = attributes(tag);
    if (name === 'input' && ['hidden', 'submit', 'button', 'reset', 'image'].includes((attrs.type ?? 'text').toLowerCase())) continue;
    totals.controls += 1;
    const wrappedByLabel = labels.some(label => label.start <= match.index && label.end >= match.index + tag.length && label.text.length > 0);
    const named = Boolean(
      attrs['aria-label']?.trim() ||
      attrs['aria-labelledby']?.trim() ||
      (attrs.id && labelFor.has(attrs.id)) ||
      wrappedByLabel ||
      (name === 'input' && attrs.title?.trim())
    );
    if (named) totals.namedControls += 1;
    else report(file, '<' + name + '> has no associated label or accessible name');
  }

  for (const match of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button\s*>/gi)) {
    totals.controls += 1;
    const attrs = attributes('<button ' + match[1] + '>');
    if (hasName(attrs, match[2])) totals.namedControls += 1;
    else report(file, 'button has no accessible name');
  }

  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi)) {
    const attrs = attributes('<a ' + match[1] + '>');
    if (!attrs.href) continue;
    totals.links += 1;
    const inner = match[2];
    const hasImageAlt = [...inner.matchAll(/<img\b[^>]*>/gi)]
      .some(image => Boolean(attributes(image[0]).alt?.trim()));
    const hasSvgTitle = /<svg\b[\s\S]*?<title\b[^>]*>[\s\S]*?<\/title>/i.test(inner);
    if (hasName(attrs, inner) || hasImageAlt || hasSvgTitle) totals.namedLinks += 1;
    else report(file, 'link "' + attrs.href + '" has no accessible name');
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    totals.images += 1;
    const attrs = attributes(match[0]);
    if (Object.prototype.hasOwnProperty.call(attrs, 'alt')) totals.namedImages += 1;
    else report(file, 'image is missing an alt attribute');
  }

  const mains = [...html.matchAll(/<main\b/gi)].length;
  if (mains !== 1) {
    totals.missingLandmarks += 1;
    report(file, 'expected exactly one main landmark, found ' + mains);
  }

  const h1Count = [...html.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) report(file, 'expected exactly one h1, found ' + h1Count, 'warning');

  const headingLevels = [...html.matchAll(/<h([1-6])\b/gi)].map(match => Number(match[1]));
  for (let index = 1; index < headingLevels.length; index += 1) {
    if (headingLevels[index] > headingLevels[index - 1] + 1) {
      report(file, 'heading hierarchy skips from h' + headingLevels[index - 1] + ' to h' + headingLevels[index], 'warning');
    }
  }
}

for (const locale of locales) {
  const home = path.join(root, locale, 'index.html');
  if (!htmlFiles.includes(home)) failures.push(locale + '/index.html: missing localized homepage from generated output');
}

console.log('Accessibility HTML audit summary');
console.log(JSON.stringify(totals, null, 2));
console.log('Warnings: ' + warnings.length);
for (const warning of warnings.slice(0, 100)) console.warn('WARN ' + warning);
console.log('Errors: ' + failures.length);
for (const failure of failures.slice(0, 200)) console.error('FAIL ' + failure);
if (failures.length > 200) console.error('... ' + (failures.length - 200) + ' additional errors omitted');
if (failures.length) process.exit(1);
console.log('Accessibility HTML audit passed. This static check does not assess color contrast, keyboard behavior, screen-reader output, focus visibility, or rendered layout.');
