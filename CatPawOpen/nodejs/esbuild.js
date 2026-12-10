import * as esbuild from 'esbuild';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

await esbuild.build({
  entryPoints: ['src/index.js'],
  outfile: 'dist/index.js',
  bundle: true,
  minify: true,
  format: 'cjs',
  platform: 'node',
  target: 'node18',
  external: [],
  plugins: [{
    name: 'write-md5',
    setup(build) {
      build.onEnd(() => {
        if (!fs.existsSync('dist/index.js')) return;
        const hash = createHash('md5').update(fs.readFileSync('dist/index.js')).digest('hex');
        fs.writeFileSync('dist/index.js.md5', hash);
      });
    }
  }]
});
