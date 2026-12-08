import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
export const root = path.resolve(import.meta.dirname, '..');
export async function inventory(directory) {
  const result = [];
  async function walk(relative = '') {
    for (const entry of await fs.readdir(path.join(directory, relative), { withFileTypes: true })) {
      const name = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isSymbolicLink()) throw new Error(`Symlink is not allowed: ${name}`);
      if (entry.isDirectory()) await walk(name);
      else {
        const bytes = await fs.readFile(path.join(directory, name));
        result.push({ path: name, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
      }
    }
  }
  await walk();
  return result.sort((a, b) => a.path.localeCompare(b.path, 'en'));
}
export function compare(expected, actual) {
  const a = new Map(expected.map(item => [item.path, item]));
  const b = new Map(actual.map(item => [item.path, item]));
  return [...new Set([...a.keys(), ...b.keys()])].filter(name => a.get(name)?.sha256 !== b.get(name)?.sha256);
}
