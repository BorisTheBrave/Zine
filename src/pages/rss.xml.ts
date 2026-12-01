import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { href, SITE_TITLE, SITE_DESCRIPTION } from '@/lib/site';
import * as Posts from '@/lib/posts';

export async function GET(context: APIContext) {
  const posts = await Posts.all();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: new URL(href(), context.site),
    trailingSlash: true,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: p.url,
      categories: p.data.tags,
    })),
  });
}
