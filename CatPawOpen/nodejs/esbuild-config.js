import * as esbuild from 'esbuild';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

await esbuild.build({
  entryPoints: ['src/index.config.js'],
  outfile: 'dist/index.config.js',
  bundle: true,
  minify: false,
  format: 'cjs',
  platform: 'node',
  target: 'node18'
});
const hash = createHash('md5').update(fs.readFileSync('dist/index.config.js')).digest('hex');
fs.writeFileSync('dist/index.config.js.md5', hash);
