# Landing

![Version](https://img.shields.io/badge/version-b45-default) ![GitHub Issues](https://img.shields.io/github/issues/altamino/landing) ![GitHub Pull Requests](https://img.shields.io/github/issues-pr/altamino/landing)

This is a Mithril.js single-page application that can be hosted on Cloudflare Pages or Cloudflare Workers.

The public routes remain `/`, `/install`, `/privacy`, `/tos`, and `/child-safety`. `/discord` redirects to the Discord invite. Cloudflare rewrites those routes to the shared `index.html` shell in `_redirects`; unknown paths use `404.html`.

For local development, run `npx serve -s . -l 3000`. The `-s` option enables the SPA fallback required for direct navigation to clean routes.

A little of changes there will be, also no pull request will be reviewed (maybe).
