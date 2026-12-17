import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(distDir, '.ssr');
const indexHtmlPath = path.resolve(distDir, 'index.html');
const rootPlaceholder = '<div id="root"></div>';

try {
  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: {
        output: {
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  const { render } = await import(
    pathToFileURL(path.resolve(ssrOutDir, 'entry-server.mjs')).href
  );
  const appHtml = render();
  const template = await readFile(indexHtmlPath, 'utf8');

  if (!template.includes(rootPlaceholder)) {
    throw new Error(`Expected ${rootPlaceholder} placeholder in ${indexHtmlPath}`);
  }

  const prerenderedHtml = template.replace(
    rootPlaceholder,
    `<div id="root">${appHtml}</div>`,
  );
  await writeFile(indexHtmlPath, prerenderedHtml, 'utf8');
} finally {
  await rm(ssrOutDir, { recursive: true, force: true });
}
