import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Вопрос себе, вокруг которого заметка (показываем в списке и на полях)
    question: z.string().optional(),
    topic: z.string().default('Clarity'),
    // draft: true — видно в `npm run dev`, на проде не публикуется
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
