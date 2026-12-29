import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const workspace = process.cwd();
const sourceRoot = path.resolve(workspace, 'tmp/client-projects');
const destinationRoot = path.resolve(workspace, 'public/images/projects');
const manifest = JSON.parse(await fs.readFile(path.join(sourceRoot, 'manifest.json'), 'utf8'));
const assets = {};
let originalBytes = 0;
let webBytes = 0;

for (const project of manifest) {
  const folder = path.resolve(destinationRoot, project.slug);
  if (!folder.startsWith(destinationRoot + path.sep)) throw new Error('Invalid project destination');
  await fs.mkdir(folder, { recursive: true });
  assets[project.slug] = [];
  for (const [index, image] of project.images.entries()) {
    const source = path.resolve(sourceRoot, project.slug, image.file);
    if (!source.startsWith(sourceRoot + path.sep)) throw new Error('Invalid project source');
    const filename = String(index + 1).padStart(2, '0');
    const full = path.join(folder, filename + '.webp');
    const thumbnail = path.join(folder, filename + '-thumb.webp');
    const info = await sharp(source).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 88 }).toFile(full);
    await sharp(source).rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(thumbnail);
    originalBytes += image.bytes;
    webBytes += (await fs.stat(full)).size + (await fs.stat(thumbnail)).size;
    assets[project.slug].push({
      src: `/images/projects/${project.slug}/${filename}.webp`,
      thumbnail: `/images/projects/${project.slug}/${filename}-thumb.webp`,
      width: info.width,
      height: info.height,
      sourceFilename: image.original,
      sourceSha256: image.sha256,
    });
  }
  console.log(project.slug + ': ' + assets[project.slug].length + ' images');
}

await fs.writeFile('lib/project-assets.json', JSON.stringify(assets, null, 2) + '\n');
console.log(JSON.stringify({ originalBytes, webBytes, projects: Object.keys(assets).length }));
