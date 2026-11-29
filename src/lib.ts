import { getCollection } from 'astro:content';

export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const SITE = {
  title: 'Clear it, Max',
  description:
    'Field notes from a real attempt to take life seriously: money, growth and clear thinking. No courses, no quick fixes.',
};

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
