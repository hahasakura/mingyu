import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';
import { bundleLicenseEntries } from '../scripts/bundle-licenses.mjs';

export const pagesBase = '/mingyu/';

// Project Pages serves only the browser app. Keep Worker routes and its root-scoped
// service worker out of this build, including any generated API endpoints.
export function projectPages(root: string): Plugin {
  return {
    name: 'mingyu-project-pages',
    enforce: 'pre',
    transform(source, id) {
      const file = relative(root, id).replaceAll('\\', '/');
      if (!file.startsWith('src/') || !/\.tsx?$/.test(file)) return;
      // These URLs are constructed in JSX/TS, outside Vite's HTML and CSS handling.
      const code = source.replace(/(["'`])\/(cards|divination-assets)\//g, '$1' + pagesBase + '$2/');
      if (code !== source) return { code, map: null };
    },
    generateBundle() {
      const dir = join(root, 'public');
      for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile()) continue;
        const file = join(entry.parentPath, entry.name);
        const fileName = relative(dir, file).replaceAll('\\', '/');
        if (/^(?:cards\/|divination-assets\/|[^/]+\.png$)/.test(fileName)) {
          this.emitFile({ type: 'asset', fileName, source: readFileSync(file) });
        }
      }
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
      const notices = bundleLicenseEntries(root);
      for (const file of ['README.md', '来源.md']) {
        notices.push({ name: 'src/data/zhouyi/' + file, data: readFileSync(join(root, 'src/data/zhouyi', file)) });
      }
      this.emitFile({
        type: 'asset', fileName: 'notices.txt',
        source: [
          '命语 Mingyu · https://github.com/Brhiza/mingyu',
          'GitHub Pages 适配 · https://github.com/hahasakura/mingyu',
          ...notices.map(item => '\n--- ' + item.name + ' ---\n' + item.data.toString('utf8')),
        ].join('\n'),
      });
    },
  };
}
