import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import { satteri, satteriCreateHighlightFn, satteriHighlightPlugin } from '@astrojs/markdown-satteri';
import { defineHastPlugin } from 'satteri';
import { defaultSchema, sanitize } from 'hast-util-sanitize';
import { slug } from 'github-slugger';
import contentAssets from './integrations/content-assets.mjs';

const columnAlign = ['style', 'text-align: left', 'text-align: center', 'text-align: right'];

const schema = {
  ...defaultSchema,
  tagNames: [...defaultSchema.tagNames, 'abbr', 'dfn', 'cite', 'aside', 'figure', 'figcaption'],
  attributes: { ...defaultSchema.attributes, th: [columnAlign], td: [columnAlign] },
  protocols: { ...defaultSchema.protocols, href: ['http', 'https', 'mailto'] },
  clobber: ['name'],
};

const base = process.env.BASE_PATH ?? '/Zine';
const posts = new URL('./src/content/posts/', import.meta.url);

function isDemoFigure(node) {
  const children = node.children?.filter((c) => c.type !== 'text' || c.value.trim());
  const href = node.properties?.href;
  return (
    node.tagName === 'a' &&
    children.length === 1 &&
    children[0].tagName === 'img' &&
    typeof href === 'string' &&
    !URL.canParse(href) &&
    /^[^/#?][^#?]*(\/|\.html)([#?]|$)/.test(href)
  );
}

function linkDemoFigures(node, fileURL) {
  if (isDemoFigure(node)) {
    const target = new URL(node.properties.href, fileURL);
    if (target.pathname.endsWith('/')) target.pathname += 'index.html';
    const file = new URL(target.pathname, target);
    if (!file.href.startsWith(posts.href) || !existsSync(file))
      throw new Error(`${fileURLToPath(fileURL)}: no demo at ${node.properties.href}`);
    const [year, post, ...rest] = target.href.slice(posts.href.length).split('/');
    node.properties.href = [base, 'content', slug(year), slug(post), ...rest].join('/');
    node.properties.dataDemo = '';
  }
  node.children?.forEach((child) => linkDemoFigures(child, fileURL));
}

const sanitizeHtml = defineHastPlugin({
  name: 'sanitize-html',
  after(root, ctx) {
    const tree = sanitize(root, schema);
    if (ctx.fileURL) linkDemoFigures(tree, ctx.fileURL);
    ctx.replaceNode(root, tree);
  },
});

const highlight = satteriHighlightPlugin(await satteriCreateHighlightFn('shiki'));

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://procjam.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ features: { rawHtml: true }, hastPlugins: [sanitizeHtml, highlight] }),
  },
  integrations: [contentAssets(), sitemap({ filter: (page) => !page.includes('/print/') }), pagefind()],
});
