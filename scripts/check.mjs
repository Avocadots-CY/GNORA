import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root, inventory } from './files.mjs';
const directory = path.join(root, 'site');
const files = await inventory(directory);
const names = new Set(files.map(item => item.path));
const failures = [];
let html = 0, js = 0, references = 0;
for (const item of files) {
  if (/\.js$/.test(item.path)) {
    js++;
    const result = spawnSync(process.execPath, ['--check', path.join(directory, item.path)], { encoding: 'utf8' });
    if (result.status !== 0) failures.push(result.stderr);
  }
  if (/\.json$/.test(item.path)) JSON.parse(await fs.readFile(path.join(directory, item.path), 'utf8'));
  if (!/\.(html|css|js)$/.test(item.path)) continue;
  const text = await fs.readFile(path.join(directory, item.path), 'utf8');
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[A-Z0-9]{16}/.test(text)) failures.push(`Possible credential: ${item.path}`);
  if (item.path.endsWith('.html')) {
    html++;
    for (const pattern of [/<html\b[^>]*\blang=/i, /<title>.+?<\/title>/is, /name="viewport"/i]) {
      if (!pattern.test(text)) failures.push(`Missing page metadata ${pattern}: ${item.path}`);
    }
  }
  const links = item.path.endsWith('.html') ? [...text.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)].map(m => m[1]) : item.path.endsWith('.css') ? [...text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)].map(m => m[1]) : [...text.matchAll(/(?:from\s*|import\s*\()\s*["'](\.[^"']+)["']/g)].map(m => m[1]);
  for (const link of links) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(link) || link.includes('${')) continue;
    let target = decodeURIComponent(link.split(/[?#]/)[0]);
    if (!target) continue;
    target = target.startsWith('/') ? target.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(item.path), target));
    if (!path.posix.extname(target)) target = target.replace(/\/$/, '') + '/index.html';
    references++;
    if (!names.has(target)) failures.push(`Missing reference: ${item.path} -> ${link}`);
  }
}
if (failures.length) { console.error([...new Set(failures)].join('\n')); process.exitCode = 1; }
else console.log(`Checked ${files.length} files, ${html} HTML pages, ${js} JavaScript files, JSON and ${references} local references.`);
