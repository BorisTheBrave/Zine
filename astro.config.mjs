import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { defineMdastPlugin } from 'satteri';
import contentAssets from './integrations/content-assets.mjs';

function safeUrl(node, ctx) {
  if (URL.canParse(node.url) && !/^(https?|mailto):/i.test(node.url)) ctx.replaceNode(node, { ...node, url: '#' });
}

const safeMarkdown = defineMdastPlugin({
  name: 'safe-markdown',
  html(node, ctx) {
    ctx.replaceNode(node, { type: 'text', value: node.value });
  },
  link: safeUrl,
  definition: safeUrl,
  image: safeUrl,
});

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://procjam.github.io',
  base: process.env.BASE_PATH ?? '/Zine',
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ mdastPlugins: [safeMarkdown] }),
  },
  integrations: [contentAssets(), sitemap({ filter: (page) => !page.includes('/print/') })],
});
