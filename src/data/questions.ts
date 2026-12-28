// Карта журнала: вопросы вместо ленты. note = id заметки, которая отвечает на вопрос.
// Статус «written» ставим только вместе с опубликованной заметкой.
export type Status = 'written' | 'practice' | 'open';
export interface Question { q: string; status: Status; note?: string; href?: string; detail: string }

export const questions: { area: string; about: string; items: Question[] }[] = [
  {
    area: 'Clarity',
    about: 'Knowing why I got up this morning and what I am doing.',
    items: [
      { q: 'What do I do when I wake up with anxiety?', status: 'written', note: 'clear-your-emotions', detail: 'One question, asked on paper' },
    ],
  },
  {
    area: 'Energy',
    about: 'Sleep, mornings, moving. Nothing else holds without it.',
    items: [
      { q: 'How do I wake up earlier if I hate mornings?', status: 'written', note: 'slow-habits', detail: 'Ten minutes a week, still running' },
      { q: 'How do I exercise without quitting by week four?', status: 'practice', href: '/start-here#model-4-my-own-pace', detail: 'Week six, my longest run so far' },
    ],
  },
  {
    area: 'Money',
    about: 'The first of my two goals.',
    items: [
      { q: 'Where do clients come from, month after month?', status: 'open', detail: 'No note until I have done it' },
      { q: 'What does one lead really cost?', status: 'open', detail: 'No note until I have the numbers' },
    ],
  },
];
