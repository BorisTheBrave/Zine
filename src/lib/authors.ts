import { type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import * as Posts from './posts';
import type { Post } from './posts';

export interface Author {
  id: string;
  name: string;
  profile: CollectionEntry<'authors'>['data'];
  posts: Post[];
  first: Date;
  photo?: string;
}

let cache: Promise<Author[]> | undefined;

export function loadAuthors(): Promise<Author[]> {
  if (import.meta.env.DEV) return build();
  cache ??= build();
  return cache;
}

async function build(): Promise<Author[]> {
  const byId = new Map<string, Author>();
  for (const post of await Posts.all()) {
    for (const { id, data } of post.authors) {
      const a = byId.get(id) ?? { id, name: data.name, profile: data, posts: [], first: post.data.date };
      a.posts.push(post);
      if (post.data.date < a.first) a.first = post.data.date;
      byId.set(id, a);
    }
  }

  for (const a of byId.values()) {
    if (a.profile.avatar)
      a.photo = (await getImage({ src: a.profile.avatar, width: 192, height: 192, fit: 'cover' })).src;
    else if (a.profile.github) a.photo = `https://github.com/${a.profile.github}.png?size=192`;
  }

  return [...byId.values()].sort((x, y) => x.first.getTime() - y.first.getTime() || x.name.localeCompare(y.name));
}
