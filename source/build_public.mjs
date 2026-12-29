import { compile } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { build } from 'esbuild';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'source', 'legacy');
const scratch = await mkdtemp(join(root, 'node_modules', '.public-'));
const common = {
  absWorkingDir: root,
  alias: { '@': source },
  bundle: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
};
const paths = [
  '/about/', '/services/contest/', '/services/editor/', '/notices/', '/notices/detail.html', '/support/',
  '/support/guide/', '/support/help/', '/support/privacy/', '/support/contact/',
];

try {
  const server = join(scratch, 'render.mjs');
  const style = await readFile(join(source, 'tailwind.css'), 'utf8');
  const tailwind = await compile(style, { base: source, onDependency() {} });
  const scanner = new Scanner({ sources: [{ base: source, pattern: '**/*.{ts,tsx}', negated: false }] });
  await Promise.all([
    writeFile(join(root, 'dist', 'assets', 'legacy-base.css'), tailwind.build(scanner.scan())),
    build({
      ...common,
      entryPoints: { 'legacy-public': 'source/legacy/client.tsx' },
      outdir: 'dist/assets',
      assetNames: 'legacy-files/[name]-[hash]',
      external: ['/assets/*'],
      loader: { '.svg': 'text', '.woff2': 'file', '.woff': 'file', '.ttf': 'file' },
      minify: true,
    }),
    build({
      ...common,
      entryPoints: ['source/legacy/render.tsx'],
      outfile: server,
      platform: 'node',
      format: 'esm',
      external: ['react', 'react-dom'],
      loader: { '.css': 'empty', '.svg': 'text' },
    }),
  ]);
  await copyFile(join(root, 'node_modules/katex/LICENSE'), join(root, 'dist/assets/legacy-files/LICENSE-KaTeX.txt'));
  const { default: renderPage } = await import(pathToFileURL(server));
  const pages = Object.fromEntries(paths.map((path) => [path, renderPage(path)]));
  await writeFile(join(source, 'prerendered.json'), `${JSON.stringify(pages, null, 2)}\n`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
