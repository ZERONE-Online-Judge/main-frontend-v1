import { build } from 'esbuild';
import { copyFile, readFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'source', 'home');
const scratch = await mkdtemp(join(root, 'node_modules', '.home-'));
const common = {
  absWorkingDir: root,
  alias: { '@': source },
  bundle: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
};

try {
  const server = join(scratch, 'render.cjs');
  await Promise.all([
    build({
      ...common,
      entryPoints: [
        { in: 'source/home/client.tsx', out: 'original-home' },
        { in: 'source/home/spotlight-entry.js', out: 'spotlight' },
      ],
      outdir: 'dist/assets',
      minify: true,
    }),
    copyFile(join(source, 'styles', 'design-tokens.css'), join(root, 'dist', 'assets', 'contest-design-tokens.css')),
    build({
      ...common,
      entryPoints: ['source/home/render.tsx'],
      outfile: server,
      platform: 'node',
      packages: 'external',
      loader: { '.css': 'empty' },
    }),
  ]);
  // Normalize the line ends of Three.js GLSL sources in the checked-in bundle.
  const client = join(root, 'dist/assets/original-home.js');
  await writeFile(client, (await readFile(client, 'utf8')).replace(/[ \t]+$/gm, ''));
  const { default: { default: html } } = await import(pathToFileURL(server));
  await writeFile(join(root, 'source', 'index.html'), `    <div id="home-app">${html}</div>\n`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
