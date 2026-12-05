import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'dist');

const files = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'site.webmanifest',
];

const directories = ['assets', 'zh-cn', 'zh-tw', 'privacy', 'terms'];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const file of files) {
  await copyFile(join(root, file), join(outDir, file));
}

for (const directory of directories) {
  await cp(join(root, directory), join(outDir, directory), { recursive: true });
}

console.log(`packed static site into dist/ (${files.length} files + ${directories.length} directories)`);
