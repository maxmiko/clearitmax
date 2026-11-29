import { getCollection } from 'astro:content';

/** Заметки от новых к старым; номер — порядковый по дате (No. 01 — первая). */
export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  const asc = [...notes].sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  const numbered = asc.map((n, i) => ({ ...n, number: String(i + 1).padStart(2, '0') }));
  return numbered.reverse();
}

export const SITE = {
  title: 'Clear it, Max',
  description:
    'Field notes from one real attempt to take life seriously. Money, growth and clear thinking. No courses, no quick fixes.',
};

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
