import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { slug } from 'github-slugger';
import * as Posts from './posts';
import type { Post } from './posts';

type AuthorProfile = CollectionEntry<'authors'>['data'];

export interface Author {
  slug: string;
  name: string;
  posts: Post[];
  first: Date;
  profile?: AuthorProfile;
  photo?: string;
}

let cache: Promise<Author[]> | undefined;

export function loadAuthors(): Promise<Author[]> {
  if (import.meta.env.DEV) return build();
  cache ??= build();
  return cache;
}

async function build(): Promise<Author[]> {
  const posts = await Posts.all();
  const profiles = new Map<string, AuthorProfile>();
  for (const entry of await getCollection('authors')) {
    profiles.set(entry.id, entry.data);
    profiles.set(slug(entry.data.name), entry.data);
  }

  const bySlug = new Map<string, Author>();
  for (const post of posts) {
    for (const name of post.data.authors) {
      const key = slug(name);
      const a = bySlug.get(key) ?? { slug: key, name, posts: [], first: post.data.date };
      a.posts.push(post);
      if (post.data.date < a.first) a.first = post.data.date;
      bySlug.set(key, a);
    }
  }

  for (const a of bySlug.values()) {
    a.profile = profiles.get(a.slug);
    if (a.profile) a.name = a.profile.name;
    if (a.profile?.avatar)
      a.photo = (await getImage({ src: a.profile.avatar, width: 192, height: 192, fit: 'cover' })).src;
    else if (a.profile?.github) a.photo = `https://github.com/${a.profile.github}.png?size=192`;
  }

  return [...bySlug.values()].sort((x, y) => x.first.getTime() - y.first.getTime() || x.name.localeCompare(y.name));
}
