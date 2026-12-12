import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { href } from './site';

export type Post = CollectionEntry<'posts'> & {
  url: string;
  authors: CollectionEntry<'authors'>[];
  poster?: string;
  zines: number[];
  version?: string;
  versions: Post[];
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

export function version(post: Post, name: string): Post {
  return post.versions.find((v) => v.version === name) ?? post;
}

async function poster(cover: Post['data']['cover']): Promise<string | undefined> {
  return cover && (await getImage({ src: cover, width: 1200 })).src;
}

async function load(): Promise<Post[]> {
  const [entries, versionFiles, zineFiles, profiles] = await Promise.all([
    getCollection('posts'),
    getCollection('versions'),
    getCollection('zines'),
    getCollection('authors'),
  ]);
  const byId = new Map(profiles.map((a) => [a.id, a]));
  for (const e of [...entries, ...versionFiles]) if (!e.rendered) throw new Error(`${e.filePath}: failed to render`);
  const folders = new Set(entries.map((e) => e.id));
  const alternates = versionFiles
    .map((entry) => {
      const cut = entry.id.lastIndexOf('/');
      return { entry, folder: entry.id.slice(0, cut), name: entry.id.slice(cut + 1) };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const { entry, folder } of alternates)
    if (!folders.has(folder)) throw new Error(`${entry.filePath}: a version needs an index.md next to it`);

  const posts = await Promise.all(
    entries
      .filter((e) => import.meta.env.DEV || !e.data.draft)
      .map(async (e) => {
        const post: Post = {
          ...e,
          url: href(`${e.id}/`),
          authors: e.data.authors.map(({ id }) => {
            const author = byId.get(id);
            if (!author) throw new Error(`src/content/posts/${e.id}: no profile at src/content/authors/${id}.yaml`);
            return author;
          }),
          poster: await poster(e.data.cover),
          zines: zineFiles
            .filter((f) => e.data.zine === Number(f.id) || f.data.articles.some((a) => cleanId(a) === e.id))
            .map((f) => Number(f.id))
            .sort((a, b) => b - a),
          versions: [],
        };
        post.versions = await Promise.all(
          alternates
            .filter((v) => v.folder === e.id)
            .map(async ({ entry, name }) => {
              const data = { ...e.data, ...entry.data };
              return {
                ...post,
                ...entry,
                id: e.id,
                collection: e.collection,
                data,
                url: href(`${entry.id}/`),
                poster: await poster(data.cover),
                version: name,
                versions: [],
              };
            }),
        );
        return post;
      }),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
