import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
const dir = 'qa/' + (process.argv[2] || 'after');
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const pages = [
  'home',
  'how-it-works',
  'services',
  'pricing',
  'areas',
  'about',
  'poo-calculator',
  'faqs',
  'get-a-quote',
  'contact',
  'privacy',
  'terms',
  '404',
];
await Promise.all(
  [375, 430, 768, 1440].map(async (width) => {
    const p = await browser.newPage({
      viewport: { width, height: width === 375 ? 812 : width === 430 ? 932 : 1000 },
    });
    let stack = [],
      height = 0;
    const w = width < 500 ? 124 : width === 768 ? 190 : 260;
    for (const [i, path] of pages.entries()) {
      await p.goto((process.env.DESIGN_URL || 'http://localhost:4321/') + (i ? path : ''));
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = 'eager';
            return img.decode();
          }),
        );
      });
      const base = dir + '/' + width + '-' + path;
      await p.screenshot({ path: base + '-fold.jpg', quality: 85 });
      const buffer = await p.screenshot({ path: base + '.jpg', quality: 86, fullPage: true });
      const { data, info } = await sharp(buffer).resize(w).png().toBuffer({ resolveWithObject: true });
      stack.push({ input: data, left: (i % 7) * (w + 4), top: 0 });
      height = Math.max(height, info.height);
      if (i === 6 || i === 12) {
        await sharp({
          create: { width: (w + 4) * stack.length, height, channels: 3, background: '#888' },
        })
          .composite(stack)
          .jpeg()
          .toFile(dir + '/' + width + '-' + i + '.jpg');
        stack = [];
        height = 0;
      }
    }
  }),
);
await browser.close();
