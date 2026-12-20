import { access, cp, copyFile, mkdir, rm } from 'node:fs/promises';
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
  '_headers',
];

const directories = ['zh-cn', 'zh-tw', 'privacy', 'terms'];
const optionalDirectories = ['tools'];

const assetFiles = [
  'site.css',
  'site.js',
  'btwidea-icon.svg',
  'btwidea-icon-dark.svg',
  'favicon.svg',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og-image.png',
];

const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

await rm(outDir, { recursive: true, force: true });
await mkdir(join(outDir, 'assets'), { recursive: true });

for (const file of files) {
  await copyFile(join(root, file), join(outDir, file));
}

for (const asset of assetFiles) {
  await copyFile(join(root, 'assets', asset), join(outDir, 'assets', asset));
}

let packedDirs = 0;
for (const directory of directories) {
  await cp(join(root, directory), join(outDir, directory), { recursive: true });
  packedDirs += 1;
}

for (const directory of optionalDirectories) {
  const source = join(root, directory);
  if (await exists(source)) {
    await cp(source, join(outDir, directory), { recursive: true });
    packedDirs += 1;
  }
}

console.log(
  `packed static site into dist/ (${files.length} root files + ${assetFiles.length} assets + ${packedDirs} directories)`,
);
