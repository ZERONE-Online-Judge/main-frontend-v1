import { build } from 'esbuild';
import { copyFile, readFile, readdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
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
  const [client] = await Promise.all([
    build({
      ...common,
      entryPoints: { 'original-home': 'source/home/client.tsx' },
      outdir: 'dist/assets',
      format: 'esm',
      splitting: true,
      chunkNames: 'home-parts/[name]-[hash]',
      metafile: true,
      minify: true,
    }),
    // This file is also loaded independently by the static support pages.
    build({
      ...common,
      entryPoints: { spotlight: 'source/home/spotlight-entry.js' },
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
  // Keep only the current build's lazy modules. Normalize whitespace in
  // Three.js shader source before checking the generated assets into Git.
  const parts = 'dist/assets/home-parts';
  const outputs = client.metafile.outputs;
  if (!Object.values(outputs).some(file => file.entryPoint === 'source/home/pages/main/type3d.js')) {
    throw new Error('The optional 3D logo must remain a separate module');
  }
  for (const filename of await readdir(join(root, parts))) {
    const path = parts + '/' + filename;
    const file = join(root, path);
    if (!(path in outputs)) {
      if (filename.endsWith('.js')) await rm(file);
    } else if (filename.endsWith('.js')) {
      await writeFile(file, (await readFile(file, 'utf8')).replace(/[ \t]+$/gm, ''));
    }
  }
  const { default: { default: html } } = await import(pathToFileURL(server));
  await writeFile(join(root, 'source', 'index.html'), `    <div id="home-app" data-no-i18n="">${html}</div>\n`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
