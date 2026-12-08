import path from 'node:path';
import { root, inventory, compare } from './files.mjs';
if (!process.argv[2]) throw new Error('Usage: node scripts/verify-snapshot.mjs <extracted-Wix-export>');
const expected = await inventory(path.join(root, 'site'));
const actual = await inventory(path.resolve(process.argv[2]));
const differences = compare(expected, actual);
if (differences.length) { console.error(differences.join('\n')); process.exitCode = 1; }
else console.log(`All ${expected.length} Wix files match the saved source byte-for-byte, including binary assets.`);
