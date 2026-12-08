import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getParallelVerse } from '../src/utils/parallelVerses.ts';

// Run after npm run build, which generates the edition data.
const readBook = (id) => JSON.parse(readFileSync(
  new URL(`../public/data/books/${id}.json`, import.meta.url), 'utf8',
));
const psalms = readBook(23);

test('the shepherd psalm maps all six verses in both directions', () => {
  for (let verse = 1; verse <= 6; verse += 1) {
    const en = getParallelVerse(psalms, 'ml', 23, verse);
    const ml = getParallelVerse(psalms, 'en', 22, verse);
    assert.equal(en.chapter, 22);
    assert.equal(en.verse, verse);
    assert.equal(ml.chapter, 23);
    assert.equal(ml.verse, verse);
  }
  assert.match(getParallelVerse(psalms, 'ml', 23, 1).text, /nothing will be lacking/);
  assert.match(getParallelVerse(psalms, 'en', 22, 1).text, /ഇടയന്/);
});

test('adjacent Psalms and daily passages preserve their native references', () => {
  const cases = [
    [22, 21, 2, /forsaken/],
    [24, 23, 1, /earth and all its fullness/],
    [46, 45, 2, /our refuge and strength/],
    [121, 120, 1, /up my eyes to the mountains/],
  ];
  for (const [chapter, enChapter, enVerse, pattern] of cases) {
    const result = getParallelVerse(psalms, 'ml', chapter, 1);
    assert.deepEqual([result.chapter, result.verse], [enChapter, enVerse]);
    assert.match(result.text, pattern);
    assert.equal(getParallelVerse(psalms, 'en', enChapter, enVerse).verse, 1);
  }
});

test('one-edition headings and unverified Psalm parallels do not guess', () => {
  assert.equal(getParallelVerse(psalms, 'en', 21, 1), undefined);
  assert.equal(getParallelVerse(psalms, 'ml', 9, 1), undefined);
  assert.equal(getParallelVerse(psalms, 'ml', 23, 7), undefined);
});

test('a regular same-number reference still works', () => {
  const result = getParallelVerse(readBook(50), 'ml', 3, 16);
  assert.deepEqual([result.chapter, result.verse], [3, 16]);
  assert.match(result.text, /God so loved the world/i);
});
