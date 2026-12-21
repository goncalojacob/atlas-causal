// Parents from the infobox of each event's English Wikipedia article (M108).
//
// Many articles about a battle, a revolt or a campaign carry an infobox with a
// "part of" field: `| partof = [[Sengoku period]]`. That field names the whole
// the article puts the event inside, and it is filled far more often than
// Wikidata's P361. This module reads it and offers the pairs to
// tools/links/parents.mjs, which runs them through the same filters as the
// Wikidata pairs: both ends dated, the child inside the parent at both ends,
// the lane rule, the nearest parent only, and the writer's own verdict.
//
// The article is read at the revision the record already cites, from the same
// cache tools/links/edges.mjs keeps, so the field read is the one in the
// revision the atlas quotes. A link is matched to a held event by its Wikidata
// id, never by its title.

import path from 'node:path';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import {
  DEFAULT_CACHE, createWikipediaFetcher, fetchArticle, pinnedRevision, leadRevisionOf, resolveTitles,
} from './edges.mjs';

export const SOURCE = 'infobox';
export const FIELDS = Object.freeze(['partof', 'part_of', 'part of']);

// A page that lists or narrates many events is never a parent.
export const NOT_A_PARENT = /^(list|lists|timeline|outline|index) of /i;

// The links in the first "part of" field of the wikitext, in order, each the
// title of the page it points to. A field runs from its `=` to the next field
// of the template or the template's end. File and category links, and links
// into another wiki, are not pages this atlas could hold.
export function partOfLinks(wikitext) {
  if (typeof wikitext !== 'string' || wikitext === '') return [];
  const field = new RegExp(`^[ \\t]*\\|[ \\t]*(?:${FIELDS.join('|')})[ \\t]*=`, 'im');
  const found = field.exec(wikitext);
  if (!found) return [];
  const rest = wikitext.slice(found.index + found[0].length);
  const end = rest.search(/\n[ \t]*(\|[ \t]*[A-Za-z_ ]+[ \t]*=|\}\})/);
  const value = end === -1 ? rest : rest.slice(0, end);
  const titles = [];
  for (const m of value.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) {
    const target = m[1].split('#')[0].trim().replace(/_/g, ' ');
    if (target === '' || /^(file|image|category|wikt|wiktionary|:)/i.test(target) || target.includes(':')) continue;
    const title = target.charAt(0).toUpperCase() + target.slice(1);
    if (!titles.includes(title)) titles.push(title);
  }
  return titles;
}

// The wikitext of a record's article at the revision it cites, from the cache,
// fetched where it is not there. Null where the record has no English article
// or the fetch fails.
export async function wikitextOf(record, { fetcher, cacheDir = DEFAULT_CACHE, dataDir }) {
  if (typeof record?.wikipedia?.en !== 'string' || record.wikipedia.en === '') return null;
  const oldid = pinnedRevision(record, await leadRevisionOf(record, dataDir));
  let revision = oldid;
  if (oldid === null || !existsSync(path.join(cacheDir, `${oldid}.wiki`))) {
    try {
      revision = (await fetchArticle(record.wikipedia.en, { fetcher, cacheDir, ...(oldid === null ? {} : { oldid }) })).revision;
    } catch {
      return null;
    }
  }
  const file = path.join(cacheDir, `${revision}.wiki`);
  return existsSync(file) ? readFile(file, 'utf8') : null;
}

// The pairs `{ child, parent, sources: ['infobox'] }` for the children given,
// where the field links a held event. `heldBy` maps a qid to its record and
// `eligible` says which records may be either end.
export async function infoboxPairs(children, {
  heldBy, eligible = () => true, fetcher = createWikipediaFetcher(), cacheDir = DEFAULT_CACHE, dataDir,
} = {}) {
  const links = [];
  for (const child of children) {
    const titles = partOfLinks(await wikitextOf(child, { fetcher, cacheDir, dataDir }));
    if (titles.length) links.push({ child, titles });
  }
  const qidOfTitle = await resolveTitles(links.flatMap((l) => l.titles), { fetcher, cacheDir });
  const pairs = [];
  const counts = { children: children.length, withField: links.length, links: 0, held: 0 };
  for (const { child, titles } of links) {
    for (const title of titles) {
      counts.links += 1;
      const parent = heldBy.get(qidOfTitle.get(title));
      if (!parent || parent.id === child.id || !eligible(parent) || NOT_A_PARENT.test(parent.title ?? '')) continue;
      if (pairs.some((p) => p.child === child.id && p.parent === parent.id)) continue;
      counts.held += 1;
      pairs.push({ child: child.id, parent: parent.id, sources: [SOURCE] });
    }
  }
  return { pairs, counts, calls: fetcher.calls };
}
