// @ts-check
import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// lastmod для sitemap: дата последней правки заметки (updated, иначе date).
const dir = new URL('./src/content/notes/', import.meta.url);
const lastmod = Object.fromEntries(
  readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const head = readFileSync(new URL(f, dir), 'utf8').split('---')[1] ?? '';
    const d = head.match(/^updated: *(\S+)/m)?.[1] ?? head.match(/^date: *(\S+)/m)?.[1];
    return [`/notes/${f.replace(/\.md$/, '')}`, d];
  }),
);

export default defineConfig({
  site: 'https://clearitmax.com',
  trailingSlash: 'never',
  // Прямые кавычки везде, как с обычной клавиатуры
  markdown: { smartypants: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Шрифт скачивается при сборке и раздаётся с нашего домена: запросов к Google нет (скорость, GDPR).
  fonts: [{
    provider: fontProviders.fontsource(),
    name: 'Atkinson Hyperlegible Next',
    cssVariable: '--font',
    weights: ['200 800'],
    styles: ['normal', 'italic'],
    subsets: ['latin'],
    fallbacks: ['system-ui', 'sans-serif'],
  }],
  integrations: [sitemap({
    filter: (page) => !/\/(check-your-email|welcome)$/.test(page),
    serialize(item) {
      const d = lastmod[new URL(item.url).pathname];
      return d ? { ...item, lastmod: new Date(d).toISOString() } : item;
    },
  })],
});
