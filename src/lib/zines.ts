import { getCollection, type CollectionEntry } from 'astro:content';
import * as Posts from './posts';
import type { Post } from './posts';

export interface Zine {
  number: number;
  title: string;
  cover?: CollectionEntry<'zines'>['data']['cover'];
  editors: string[];
  coverSeed: string;
  articles: Post[];
}

let cache: Promise<Map<number, Zine>> | undefined;

export function loadZines(): Promise<Map<number, Zine>> {
  if (import.meta.env.DEV) return build();
  cache ??= build();
  return cache;
}

async function build(): Promise<Map<number, Zine>> {
  const posts = await Posts.all();
  const byId = new Map(posts.map((p) => [p.id, p]));
  const [entries, profiles] = await Promise.all([getCollection('zines'), getCollection('authors')]);
  const names = new Map(profiles.map((a) => [a.id, a.data.name]));
  const zines = new Map<number, Zine>();
  const problems: string[] = [];

  for (const entry of entries) {
    const number = Number(entry.id);
    if (!Number.isInteger(number)) {
      problems.push(`src/content/zines/${entry.id}: zine files are named after the year, e.g. 2026.yaml`);
      continue;
    }
    for (const { id } of entry.data.editors)
      if (!names.has(id)) problems.push(`src/content/zines/${entry.id}: no profile at src/content/authors/${id}.yaml`);
    const placed: Post[] = [];
    for (const id of entry.data.articles) {
      const post = byId.get(Posts.cleanId(id));
      if (post) placed.push(post);
      else
        problems.push(
          `src/content/zines/${entry.id}: "${id}" is not a post. Use the post's folder path, e.g. ${number}/my-post`,
        );
    }
    const pending = posts
      .filter((p) => p.zines.includes(number) && !placed.includes(p))
      .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());

    if (pending.length) {
      console.warn(
        `[zine ${number}] ${pending.length} requested post(s) not yet placed by the editors; appended at the end:\n` +
          pending.map((p) => `  - ${p.id}`).join('\n'),
      );
    }

    zines.set(number, {
      number,
      title: entry.data.title ?? `PROCJAM Zine ${number}`,
      cover: entry.data.cover,
      editors: entry.data.editors.map(({ id }) => names.get(id) ?? id),
      coverSeed: entry.data.coverSeed ?? `zine-${number}`,
      articles: [...placed, ...pending],
    });
  }

  const known = new Set(zines.keys());
  for (const p of posts) {
    if (p.data.zine !== undefined && !known.has(p.data.zine)) {
      console.warn(
        `[zine ${p.data.zine}] ${p.id} asks to be in zine ${p.data.zine}, which has no src/content/zines/${p.data.zine}.yaml yet`,
      );
    }
  }

  if (problems.length) throw new Error(`Zine problems:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  return new Map([...zines].sort((a, b) => b[0] - a[0]));
}
