## What's this?

<!-- Post title, or what changed on the site. -->

## Submission checklist

- [ ] Folder is `src/content/posts/<year>/<slug>/` with an `index.md`
- [ ] Front matter has `title`, `date` and `authors`

  ```yaml
  ---
  title: Wave Function Collapse, by Hand
  description: One sentence that makes people want to read it.
  date: 2026-11-28
  authors: [your-name]
  tags: [tutorial, tiles]
  cover: ./cover.png
  coverAlt: What the cover shows
  zine: 2026
  ---
  ```

- [ ] Each name in `authors` has a profile at `src/content/authors/<your-name>.yaml`

  ```yaml
  name: Your Name
  github: your-github-username
  avatar: ./your-name.png
  bio: One or two sentences.
  links:
    - label: Website
      url: https://example.com
  ```

- [ ] Every image has alt text, and `cover` has `coverAlt`
- [ ] `zine: <year>` is set if this should go in the printed zine
- [ ] Demo runs under `npm run dev` with no network access
- [ ] I made this, or have permission to share everything in it
- [ ] I'm happy for this article, including its images, to be redistributed on the site, in the printed zine and
      elsewhere. This covers the article itself, not the project it's about. Any demo I've included may be hosted on
      the site.
