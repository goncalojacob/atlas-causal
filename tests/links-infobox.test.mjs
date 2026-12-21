// M108 — tools/links/infobox.mjs, the infobox "part of" field as a source of
// parents. No network: the wikitext is written here, and the title lookup is
// answered from a cache file the test writes.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { partOfLinks, infoboxPairs, NOT_A_PARENT } from '../tools/links/infobox.mjs';
import { pagePropsUrl } from '../tools/links/edges.mjs';
import { buildItems, SOURCE_LABELS } from '../tools/links/parents.mjs';

test('the field gives the pages it links, in order, and nothing from the next field', () => {
  const wiki = [
    '{{Infobox military conflict',
    '| conflict    = Battle of Mimigawa',
    '| partof      = the [[Sengoku period]] and the [[Kyushu campaign#Early|Kyūshū campaign]]',
    '| image       = [[File:Map.png|200px]]',
    '| date        = 1578',
    '}}',
  ].join('\n');
  assert.deepEqual(partOfLinks(wiki), ['Sengoku period', 'Kyushu campaign']);
});

test('the field may run over several lines until the next field or the end of the template', () => {
  const wiki = '{{Infobox civil conflict\n| part_of = {{plainlist|\n* [[Arab Spring]]\n* [[arab Winter]]}}\n}}\nText [[Cold War]].';
  assert.deepEqual(partOfLinks(wiki), ['Arab Spring', 'Arab Winter']);
});

test('an empty field, a missing field, and links to files or categories give nothing', () => {
  assert.deepEqual(partOfLinks('{{Infobox\n| part_of =\n| image = x.png\n}}'), []);
  assert.deepEqual(partOfLinks('{{Infobox\n| date = 1600\n}}'), []);
  assert.deepEqual(partOfLinks('{{Infobox\n| partof = [[File:X.png]] [[Category:Wars]] [[:fr:Guerre]]\n}}'), []);
  assert.deepEqual(partOfLinks(null), []);
});

test('only the first field is read, which is the main infobox', () => {
  const wiki = '{{Infobox\n| partof = [[Napoleonic Wars]]\n}}\n{{Campaignbox\n| partof = [[World War I]]\n}}';
  assert.deepEqual(partOfLinks(wiki), ['Napoleonic Wars']);
});

test('a list or a timeline is never a parent', () => {
  assert.ok(NOT_A_PARENT.test('List of Indigenous rebellions in Mexico and Central America'));
  assert.ok(NOT_A_PARENT.test('Timeline of the Cold War'));
  assert.ok(!NOT_A_PARENT.test('Listening post crisis'));
});

test('a link is matched to a held event by its Wikidata id, and a list page is turned away', async () => {
  const cache = await mkdtemp(path.join(tmpdir(), 'm108-'));
  try {
    const child = { id: 'battle-of-x', title: 'Battle of X', wikidata: 'Q1', wikipedia: { en: 'Battle of X' },
      sources: [{ source: 'wikipedia-en', locator: 'revision 111' }] };
    const war = { id: 'war-of-y', title: 'War of Y', wikidata: 'Q2' };
    const list = { id: 'list-of-wars', title: 'List of wars', wikidata: 'Q3' };
    await writeFile(path.join(cache, '111.wiki'), '{{Infobox\n| partof = [[War of Y]], [[List of wars]], [[Unheld war]]\n}}');
    await writeFile(path.join(cache, '111.html'), '<p>x</p>');
    await writeFile(path.join(cache, '111.title'), 'Battle of X');
    const url = pagePropsUrl(['War of Y', 'List of wars', 'Unheld war']);
    const sha = createHash('sha1').update(url).digest('hex');
    await writeFile(path.join(cache, `props-${sha}.json`), JSON.stringify({ pages: [
      { title: 'War of Y', pageprops: { wikibase_item: 'Q2' } },
      { title: 'List of wars', pageprops: { wikibase_item: 'Q3' } },
      { title: 'Unheld war', pageprops: { wikibase_item: 'Q9' } },
    ] }));
    const fetcher = { calls: 0, async get() { throw new Error('no network in tests'); } };
    const heldBy = new Map([['Q1', child], ['Q2', war], ['Q3', list]]);
    const { pairs, counts } = await infoboxPairs([child], { heldBy, fetcher, cacheDir: cache, dataDir: path.join(cache, 'data') });
    assert.deepEqual(pairs, [{ child: 'battle-of-x', parent: 'war-of-y', sources: ['infobox'] }]);
    assert.equal(counts.withField, 1);
    assert.equal(counts.links, 3);
  } finally {
    await rm(cache, { recursive: true, force: true });
  }
});

test('an item names the infobox as its source in plain words', () => {
  const byId = new Map([
    ['battle', { id: 'battle', title: 'Battle', when: { start: 1500 } }],
    ['war', { id: 'war', title: 'War', when: { start: 1490, end: 1510 } }],
  ]);
  const laneOf = new Map([['battle', 'asia'], ['war', 'asia']]);
  const { items } = buildItems([{ parent: 'war', children: ['battle'] }], {
    byId, laneOf, date: '2026-12-21', planned: '2026-12-21T10:00Z',
    sourcesOf: () => [SOURCE_LABELS.infobox, SOURCE_LABELS.P361],
  });
  assert.match(items[0].why, /^The infobox of its English Wikipedia article \("part of"\) and Wikidata \(P361, part of\) put this event inside "War"/);
});
