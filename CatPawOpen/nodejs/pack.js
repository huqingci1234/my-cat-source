import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const files = ['index.js', 'index.js.md5', 'index.config.js', 'index.config.js.md5'];
for (const file of files) {
  if (!fs.existsSync(path.join('dist', file))) throw new Error('Missing dist/' + file);
}
const zipPath = path.resolve('dist.zip');
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
execFileSync('zip', ['-j', '-q', zipPath, ...files.map(f => path.resolve('dist', f))]);
const hash = createHash('md5').update(fs.readFileSync(zipPath)).digest('hex');
fs.writeFileSync('dist.zip.md5', hash);
console.log('Created dist.zip; MD5=' + hash);
