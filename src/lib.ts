import { getCollection } from 'astro:content';

/** Заметки от новых к старым. */
export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const SITE = {
  url: 'https://clearitmax.com',
  title: 'Clear it, Max',
  description:
    'A log of self-improvement by someone who started again at 43. What I tried, the real numbers, and the parts that did not work.',
};

/** Подписка включается переменной окружения, когда готов Brevo (см. README). */
export const NEWSLETTER = import.meta.env.PUBLIC_NEWSLETTER === 'on';
export const CONTACT = import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined;
if (NEWSLETTER && !CONTACT) {
  // GDPR: собирать адреса можно, только если на сайте указан контакт ответственного.
  throw new Error('PUBLIC_NEWSLETTER=on needs PUBLIC_CONTACT_EMAIL (shown on /privacy).');
}

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
