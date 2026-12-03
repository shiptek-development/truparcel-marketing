/**
 * resize-images.js
 *
 * One-time (and repeatable) script to resize blog images to a web-safe
 * maximum width. Overwrites files in place. Safe to re-run — images already
 * within the limit are skipped.
 *
 * Usage:
 *   node scripts/resize-images.js             # resize public/img
 *   node scripts/resize-images.js --dry-run   # preview only, no writes
 *   node scripts/resize-images.js --dir public/img --max-width 1200
 */

import sharp from 'sharp';
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';

// ---------- config ----------
const DEFAULTS = {
  dir: 'public/img',
  maxWidth: 1400,   // px — enough for a full-bleed hero on a 1280px container @ 2x
  jpegQuality: 82,  // 80-85 is the sweet spot: visually lossless, meaningfully smaller
  pngQuality: 82,
};

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png']);

// ---------- helpers ----------
function formatBytes(bytes) {
  if (Math.abs(bytes) < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (Math.abs(kb) < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS, dryRun: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--dry-run') opts.dryRun = true;
    if (args[i] === '--dir' && args[i + 1]) opts.dir = args[++i];
    if (args[i] === '--max-width' && args[i + 1]) opts.maxWidth = parseInt(args[++i], 10);
  }
  return opts;
}

// ---------- main ----------
async function main() {
  const opts = parseArgs();
  const { dir, maxWidth, jpegQuality, pngQuality, dryRun } = opts;

  console.log(`\nBlog image resize`);
  console.log(`  Directory : ${dir}`);
  console.log(`  Max width : ${maxWidth}px`);
  console.log(`  Quality   : ${jpegQuality} (JPEG/PNG)`);
  console.log(`  Mode      : ${dryRun ? 'DRY RUN — no files will be written' : 'LIVE'}\n`);

  const files = await readdir(dir);
  const images = files.filter(f => SUPPORTED.has(extname(f).toLowerCase()));

  if (images.length === 0) {
    console.log('No supported images found.');
    return;
  }

  let resized = 0;
  let skipped = 0;
  let errored = 0;
  let totalOriginalBytes = 0;
  let totalOptimizedBytes = 0;

  for (const file of images) {
    const filePath = join(dir, file);

    try {
      const image = sharp(filePath);
      const meta = await image.metadata();
      const { width, height, format } = meta;
      const originalSize = (await stat(filePath)).size;

      if (!width || width <= maxWidth) {
        skipped++;
        continue;
      }

      // Build the resize + compress pipeline
      let pipeline = image.resize({ width: maxWidth, withoutEnlargement: true });

      if (format === 'jpeg') {
        pipeline = pipeline.jpeg({ quality: jpegQuality, mozjpeg: true });
      } else if (format === 'png') {
        pipeline = pipeline.png({ quality: pngQuality, compressionLevel: 9 });
      } else {
        skipped++;
        continue;
      }

      const buffer = await pipeline.toBuffer();
      const newWidth = (await sharp(buffer).metadata()).width;
      const saved = originalSize - buffer.length;

      totalOriginalBytes += originalSize;
      totalOptimizedBytes += buffer.length;

      const tag = saved > 0 ? `\x1b[32m-${formatBytes(saved)}\x1b[0m` : `\x1b[33m+${formatBytes(-saved)} (skipping write)\x1b[0m`;
      console.log(`  ${basename(file).padEnd(52)} ${String(width).padStart(4)}px → ${String(newWidth).padStart(4)}px   ${tag}`);

      // Only write if we actually saved bytes and this isn't a dry run
      if (!dryRun && saved > 0) {
        await writeFile(filePath, buffer);
      }

      resized++;
    } catch (err) {
      console.error(`  ERROR ${file}: ${err.message}`);
      errored++;
    }
  }

  // Summary
  const totalSaved = totalOriginalBytes - totalOptimizedBytes;
  console.log(`\n${'─'.repeat(70)}`);
  console.log(`Resized  : ${resized} image${resized !== 1 ? 's' : ''}`);
  console.log(`Skipped  : ${skipped} (already ≤ ${maxWidth}px or unsupported format)`);
  if (errored) console.log(`Errors   : ${errored}`);
  if (resized > 0) {
    console.log(`Saved    : ${formatBytes(totalSaved)} (${((totalSaved / totalOriginalBytes) * 100).toFixed(1)}% of processed images)`);
  }
  if (dryRun && resized > 0) {
    console.log(`\nRe-run without --dry-run to apply changes.`);
  }
  console.log('');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
