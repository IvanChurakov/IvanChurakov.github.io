import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// run `npm run build` first
const pages = ['index.html', 'uk/index.html'];
const read = (page) => readFileSync(new URL(`../dist/${page}`, import.meta.url), 'utf8');

test('every page has the certificates and contacts', () => {
  for (const page of pages) {
    const html = read(page);
    for (const needle of ['131A7B888B20CFA3', 'FECCE3772C2D3638', '81527B6CEFBD9A9A', '851735AEBB359CAE',
      'mailto:vanya.churakov01@gmail.com', 'linkedin.com/in/ivan-churakov-dev'])
      assert.ok(html.includes(needle), `${page}: ${needle}`);
  }
});
test('sections follow the recruiter reading order, PCF after experience and skills', () => {
  for (const page of pages) {
    const ids = [...read(page).matchAll(/<section[^>]*\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(ids, ['top', 'experience', 'skills', 'pcf', 'ai', 'contact'], page);
  }
});
test('the opening does not lead with PCF', () => {
  for (const page of pages) assert.doesNotMatch(read(page).split('id="experience"')[0].split('<main')[1], /PCF/, page);
});
// the names stay in a local file that is never committed
const namesFile = new URL('./private-names.txt', import.meta.url);
test('no client is named', { skip: !existsSync(namesFile) }, () => {
  const names = readFileSync(namesFile, 'utf8').split('\n').map((n) => n.trim()).filter(Boolean);
  for (const page of pages)
    for (const name of names) assert.ok(!read(page).toLowerCase().includes(name.toLowerCase()), page);
});
test('the photo is on both pages with a text alternative', () => {
  for (const page of pages) assert.match(read(page), /<img[^>]+alt="[^"]*(Ivan Churakov|Іван Чураков)[^>]*>/, page);
});
test('link preview and language tags are in the static HTML', () => {
  for (const page of pages) {
    const html = read(page);
    for (const needle of ['property="og:title"', 'property="og:image"', 'hreflang="uk"', 'rel="icon"']) assert.ok(html.includes(needle), `${page}: ${needle}`);
  }
});
test('experience reads top to bottom, from junior to senior', () => {
  for (const page of pages) {
    const section = read(page).split('id="experience"')[1].split('id="skills"')[0];
    const roles = [...section.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((m) => m[1]);
    assert.deepEqual(roles, ['Junior Software Engineer', 'Software Engineer', 'Senior Software Engineer'], page);
  }
});
