import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
for (const file of await readdir('public/images')) {
  if (/\.gif$/i.test(file)) {
    await sharp(`public/images/${file}`, { animated: false }).webp({ quality: 88 }).toFile(`public/images/${file.replace(/\.gif$/i,'.webp')}`);
  }
}
