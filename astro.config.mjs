import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri, satteriCreateHighlightFn, satteriHighlightPlugin } from '@astrojs/markdown-satteri';
import { defineHastPlugin } from 'satteri';
import { defaultSchema, sanitize } from 'hast-util-sanitize';
import contentAssets from './integrations/content-assets.mjs';

const columnAlign = ['style', 'text-align: left', 'text-align: center', 'text-align: right'];

const schema = {
  ...defaultSchema,
  tagNames: [...defaultSchema.tagNames, 'abbr', 'dfn', 'cite', 'aside', 'figure', 'figcaption'],
  attributes: { ...defaultSchema.attributes, th: [columnAlign], td: [columnAlign] },
  protocols: { ...defaultSchema.protocols, href: ['http', 'https', 'mailto'] },
  clobber: ['name'],
};

const sanitizeHtml = defineHastPlugin({
  name: 'sanitize-html',
  after(root, ctx) {
    ctx.replaceNode(root, sanitize(root, schema));
  },
});

const highlight = satteriHighlightPlugin(await satteriCreateHighlightFn('shiki'));

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://procjam.github.io',
  base: process.env.BASE_PATH ?? '/Zine',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ features: { rawHtml: true }, hastPlugins: [sanitizeHtml, highlight] }),
  },
  integrations: [contentAssets(), sitemap({ filter: (page) => !page.includes('/print/') })],
});
