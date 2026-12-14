import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { copy, matches, projects } from './content.js';

test('Polish and English copy use the same keys', () => {
  assert.deepEqual(Object.keys(copy.en).sort(), Object.keys(copy.pl).sort());
});

test('project source links remain unpublished until repositories are public', () => {
  assert.ok(projects.every(project => project.source === ''));
});

test('demo match records use synthetic example names', () => {
  assert.ok(matches.every(match => ['Example Open', 'Sample Classic', 'Demo Masters'].includes(match.event)));
});

test('GitHub Pages build inputs and workflow are present', () => {
  const html = readFileSync('index.html', 'utf8');
  for (const asset of ['styles.css', 'home.js', 'favicon.svg']) assert.ok(html.includes(asset));
  for (const file of ['index.html', 'styles.css', 'home.js', 'project-pointedge.html', 'project-scraper.html', 'project.js', 'favicon.svg', 'og.png']) {
    assert.ok(existsSync(file), `${file} should exist`);
  }
  assert.ok(readFileSync('build.mjs', 'utf8').includes("'og.png'"));
  assert.ok(readFileSync('.github/workflows/deploy.yml', 'utf8').includes('upload-pages-artifact'));
});
