import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const withCdn = args.includes('--cdn');
const src = path.resolve(args.find((a) => !a.startsWith('--')) || '.');
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const pkg = JSON.parse(fs.readFileSync(path.join(src, 'package.json'), 'utf8'));
const version = pkg.version;
const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;
if (!SEMVER.test(version)) throw new Error(`package.json version "${version}" is not semver`);

const parse = (v) => {
  const [, major, minor, patch, pre] = v.match(SEMVER);
  return { nums: [major, minor, patch].map(Number), pre: pre || null };
};
const compare = (a, b) => {
  const pa = parse(a);
  const pb = parse(b);
  for (let i = 0; i < 3; i++) if (pa.nums[i] !== pb.nums[i]) return pa.nums[i] - pb.nums[i];
  if (pa.pre === pb.pre) return 0;
  if (!pa.pre) return 1;
  if (!pb.pre) return -1;
  return pa.pre < pb.pre ? -1 : 1;
};

function setOutput(name, value) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`);
}

function copyDir(from, to) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  for (const file of fs.readdirSync(from)) fs.copyFileSync(path.join(from, file), path.join(to, file));
}

function publishCdn() {
  const cdn = path.join(site, 'cdn');
  const listFile = path.join(cdn, 'versions.json');
  const list = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, 'utf8')) : { latest: null, versions: [] };
  copyDir(path.join(src, 'fonts'), path.join(cdn, version));
  list.versions = [...new Set([...list.versions, version])].sort(compare).reverse();
  const stable = list.versions.filter((v) => !parse(v).pre);
  const isLatest = !parse(version).pre && stable[0] === version;
  if (isLatest) {
    copyDir(path.join(src, 'fonts'), path.join(cdn, 'latest'));
    list.latest = version;
  }
  fs.writeFileSync(listFile, `${JSON.stringify(list, null, 2)}\n`);
  console.log(`CDN: published ${version}${isLatest ? ' as latest' : ''}`);
  return isLatest;
}

function buildListing() {
  const tags = JSON.parse(fs.readFileSync(path.join(src, 'tags.json'), 'utf8'));
  delete tags._comment;
  const css = fs.readFileSync(path.join(src, 'fonts/katachiicons.css'), 'utf8');
  const glyphs = new Set([...css.matchAll(/^\.ki-([a-z0-9-]+):before/gm)].map((m) => m[1]));
  const tagsFor = (category, base) => {
    if (tags[category]?.[base]) return tags[category][base];
    for (const c in tags) if (tags[c][base]) return tags[c][base];
    return '';
  };

  const iconsDir = path.join(src, 'icons');
  const categories = [];
  const icons = [];
  const missing = [];
  for (const category of fs.readdirSync(iconsDir).sort()) {
    const dir = path.join(iconsDir, category);
    if (!fs.statSync(dir).isDirectory()) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    categories.push({ name: category, count: files.length });
    for (const file of files) {
      const name = file.slice(0, -4);
      if (!glyphs.has(name)) missing.push(name);
      const svg = fs.readFileSync(path.join(dir, file), 'utf8').trim();
      const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      const base = name.replace(/-(fill|line)$/, '');
      icons.push([name, categories.length - 1, tagsFor(category, base), inner]);
    }
  }
  if (missing.length) throw new Error(`No font glyph for ${missing.length} icons: ${missing.join(', ')}`);

  fs.mkdirSync(path.join(site, 'data'), { recursive: true });
  fs.writeFileSync(
    path.join(site, 'data/icons.js'),
    `window.KATACHI_ICONS = ${JSON.stringify({ version, categories, icons })};\n`
  );

  const indexFile = path.join(site, 'index.html');
  const index = fs.readFileSync(indexFile, 'utf8').replace(/\?v=[0-9A-Za-z.+-]+"/g, `?v=${version}"`);
  fs.writeFileSync(indexFile, index);

  console.log(`Listing: ${icons.length} icons in ${categories.length} categories, version ${version}`);
}

const isLatest = withCdn ? publishCdn() : true;
setOutput('latest', String(isLatest));
if (isLatest) buildListing();
else console.log(`Listing: kept, ${version} is not the latest stable version`);
