---
name: Blog CMS setup
description: Decap CMS installed for blog content management, markdown files in content/blog/
type: project
---

> **Outdated (noted 2026-11-06):** written before the `/admin2` editorial workflow. There is no working `draft` field — see CLAUDE.md → Content — Blog Posts and Editorial Workflow — Admin2 for current behavior.


Blog content is managed via Decap CMS. Posts live as Markdown files in `content/blog/` at the project root.

**Why:** Replaced mock data (src/mocks/blog.ts) with real content from legacy PagesCMS migration (209 posts).

**How to apply:** When working on blog features, read posts via `src/lib/blog.ts` → `getAllPosts()` / `getPostBySlug()`. Frontmatter fields: title, date, readTime, img, blurb, description, seo_title, author (first name), category (optional), featured, draft.

Key architectural decisions:
- gray-matter runs at BUILD TIME only via a Vite transform plugin in vite.config.ts (markdownPlugin) — never in the browser
- import.meta.glob('/content/blog/*.md', { eager: true }) loads all posts
- Decap admin UI at /admin — served via serveAdminPlugin middleware in vite.config.ts
- /admin/config.yml also explicitly served by the middleware (Vite's SPA fallback would otherwise intercept it)
- Images live in public/img/, referenced as /img/filename in frontmatter
- scripts/resize-images.js resizes oversized images to max 1400px wide using sharp (run with npm run resize-images)
- vite-plugin-image-optimizer compresses images at build time (quality: 75)

Local dev: run `npm run dev` + `npm run cms` in separate terminals. Admin uses local_backend proxy on port 8081 (no GitHub auth needed locally).
