import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    // Заголовок на странице: может добавить наш угол
    title: z.string(),
    // Заголовок для поиска (<title>): как можно ближе к реальному запросу
    seoTitle: z.string().optional(),
    description: z.string(),
    // Короткий ответ на первом экране: совет, ради которого человек пришёл из поиска
    answer: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Вопрос себе, вокруг которого заметка
    question: z.string().optional(),
    topic: z.string().default('Clarity'),
    // Показать под заметкой ссылку на планировщик подъёма
    planner: z.boolean().default(false),
    // draft: true: видно в `npm run dev`, на проде не публикуется
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
