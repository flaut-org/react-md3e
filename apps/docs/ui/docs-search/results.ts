export interface SearchEntry {
  title: string;
  group: string;
  href: string;
  text: string;
}

const storageKey = 'react-md3e-recent-docs';
const suggestions = ['/components/button/', '/components/text-field/', '/components/dialog/', '/guides/theming/'];
let sessionPages: string[] | undefined;

export function recentPages(): string[] {
  if (sessionPages) {
    return sessionPages;
  }

  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');

    return Array.isArray(saved) ? saved.filter((item): item is string => typeof item === 'string').slice(0, 4) : [];
  } catch {
    return [];
  }
}

export function remember(entry: SearchEntry) {
  const pages = [entry.href, ...recentPages().filter((href) => href !== entry.href)].slice(0, 4);

  try {
    localStorage.setItem(storageKey, JSON.stringify(pages));
  } catch {
    sessionPages = pages;
  }
}

function score(entry: SearchEntry, query: string, words: string[]) {
  const title = entry.title.toLowerCase();
  const subject = `${title} ${entry.group} ${entry.href}`.toLowerCase();

  if (title === query) {
    return 5;
  }

  if (title.startsWith(query)) {
    return 4;
  }

  if (words.every((word) => title.includes(word))) {
    return 3;
  }

  if (words.every((word) => subject.includes(word))) {
    return 2;
  }

  const text = entry.text.toLowerCase();

  return words.every((word) => subject.includes(word) || text.includes(word)) ? 1 : 0;
}

export function search(index: SearchEntry[], query: string, recent: string[]) {
  const groups = new Map<string, SearchEntry[]>();
  const needle = query.toLowerCase().trim();
  const words = needle.split(/\s+/);

  if (!needle) {
    const picks = (urls: string[]) => urls.flatMap((href) => index.find((entry) => entry.href === href) ?? []);

    groups.set('Recent', picks(recent));
    groups.set('Suggested', picks(suggestions.filter((href) => !recent.includes(href))));
  } else {
    const hits = index
      .map((entry) => ({ entry, rank: score(entry, needle, words) }))
      .filter((hit) => hit.rank > 0)
      .sort((a, b) => b.rank - a.rank);

    for (const { entry } of hits) {
      const group = groups.get(entry.group) ?? [];

      if (group.length < 8) {
        group.push(entry);
        groups.set(entry.group, group);
      }
    }
  }

  return [...groups].flatMap(([group, entries]) => entries.map((entry) => ({ group, entry })));
}
