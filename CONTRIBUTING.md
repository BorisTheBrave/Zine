# Contributing to the PROCJAM Zine

## Add a post

1. Make a folder at `src/content/posts/<year>/<your-post-slug>/`. Use lowercase words with dashes, for example
   `src/content/posts/2026/wave-function-collapse-by-hand/`.
2. Put an `index.md` in it, starting from the template below. Images go in the same folder.

```markdown
---
title: Wave Function Collapse, by Hand
description: One sentence that makes people want to read it.
date: 2026-11-28
authors: [your-name] # your profile's file name
tags: [tutorial, tiles]
cover: ./cover.png # optional
coverAlt: What the cover shows
---

Your article, in Markdown. Images: ![a tiled map](./map.png)
```

Some HTML works: `<abbr>`, `<dfn>`, `<cite>`, `<aside>`, `<figure>`, `<figcaption>`, `<details>` and `<kbd>`. Everything else gets stripped.

### Hero images

Images you want to show off go in `heroes`. They appear as a carousel at the top of the post, and are left out of the
printed zine.

```yaml
heroes:
  - image: ./forest.png
    alt: A snowy forest of evergreen trees
```

### Putting it in the zine

Posts appear on the site by default. To ask for one to go in a year's printed zine, add:

```yaml
zine: 2026
```

### More than one version

To publish a second version of a post, such as a shorter one for print, add `index.<name>.md` next to `index.md`.
`index.zine.md` gets its own page at `/<year>/<your-post-slug>/zine/`, and each version links to the others.

A version takes its details from `index.md`. Its frontmatter is optional and can only change `title`, `description`,
`cover` and `coverAlt`.

The printed zine uses a post's `zine` version when it has one.

## Your profile

Every author needs a profile at `src/content/authors/<your-name>.yaml`. The file name is what goes in `authors:`, so
pick one nobody else has used. Only `name` is required:

```yaml
name: Your Name
github: your-github-username # uses your GitHub avatar
avatar: ./your-name.png # or a square image next to this file; wins over github
bio: One or two sentences.
links:
  - label: Website
    url: https://example.com
```

## Playable entries

If your post comes with something that runs in the browser, put it in a `demo/` folder next to `index.md`, with
`demo/index.html` as the entry page, and add:

```yaml
demo:
  height: 480 # optional
cover: ./poster.png
```

Demos run offline, in a sandbox:

- **No network.** Your demo can load files from its own folder, but nothing from other sites.
- **No `eval` or `new Function`.** Code that builds code from strings is blocked.
- **No access to the rest of the site:** cookies, `localStorage`, popups, forms and navigation are all blocked.

The build adds a security policy to your `index.html` that enforces the network and `eval` rules, so test with
`npm run dev`: if something works on its own but breaks there, it is probably reaching outside its folder.

### Playable figures

To make an image in the article playable, link it to your demo:

```markdown
[![Eight runs with contrasting palettes](./ranges.png)](./demo/?view=ranges)
```

## Video

Short loops (a few MB, `.webm` or `.mp4`) can live in your folder:

```yaml
video:
  src: ./loop.webm
  loop: true # autoplay, muted, looping
cover: ./poster.png
```

For anything longer, upload it to YouTube or Vimeo:

```yaml
video:
  src: youtube:dQw4w9WgXcQ # or vimeo:123456789
```

## Local Dev

```sh
npm install
npm run dev
npx playwright install chromium
npm run build && npm run zine:pdf
```
