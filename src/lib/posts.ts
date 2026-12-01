import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { href } from './site';

export type Post = CollectionEntry<'posts'> & {
  url: string;
  poster?: string;
  zines: number[];
};

let cache: Promise<Post[]> | undefined;

export function all(): Promise<Post[]> {
  if (import.meta.env.DEV) return load();
  cache ??= load();
  return cache;
}

export function cleanId(id: string): string {
  return id.replace(/^\/|\/$/g, '');
}

async function load(): Promise<Post[]> {
  const [entries, zineFiles] = await Promise.all([
    getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft),
    getCollection('zines'),
  ]);
  const posts = await Promise.all(
    entries.map(async (e) => ({
      ...e,
      url: href(`${e.id}/`),
      poster: e.data.cover && (await getImage({ src: e.data.cover, width: 1200 })).src,
      zines: zineFiles
        .filter((f) => e.data.zine === Number(f.id) || f.data.articles.some((a) => cleanId(a) === e.id))
        .map((f) => Number(f.id))
        .sort((a, b) => b - a),
    })),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
