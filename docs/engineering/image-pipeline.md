---
name: Image optimization pipeline
description: Blog images are resized with a script and compressed at build time via vite-plugin-image-optimizer
type: project
---

Two-stage image optimization pipeline for blog images in public/img/:

**Stage 1 — One-time resize (scripts/resize-images.js):**
- Resizes images wider than 1400px down to 1400px max (keeps aspect ratio)
- Uses sharp with mozjpeg for JPEG, compressionLevel 9 for PNG
- Run: `npm run resize-images` or `node scripts/resize-images.js --dry-run` to preview
- Re-run after adding new images from Decap CMS uploads

**Stage 2 — Build-time compression (vite-plugin-image-optimizer):**
- Runs during `npm run build`, outputs to out/img/
- Quality: 75 for JPEG/PNG/WebP
- Skips files where optimized version would be larger

**Why:** Legacy blog images were raw camera photos (up to 6720px wide, 6MB each). Script saved 47MB from 36 images. Total public/img/ was 109MB.
