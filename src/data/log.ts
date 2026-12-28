// Журнал практики: единственное место, где живут цифры для главной.
// Обновлять раз в неделю, только фактом (что было), никогда планом.
// Источники: notes/slow-habits (05.12), start-here (21.12.2026).

export interface Week { wake: string; until?: string }

/** Июль 2026: три недели подъёма в 5:30, потом около месяца отката («10, иногда 11»). */
export const july: Week[] = [
  { wake: '5:30' }, { wake: '5:30' }, { wake: '5:30' },
  { wake: '10:00', until: '11:00' }, { wake: '10:00', until: '11:00' },
  { wake: '10:00', until: '11:00' }, { wake: '10:00', until: '11:00' },
];

/** С 16 ноября 2026, одна строка = одна неделя. */
export const slow: Week[] = [
  { wake: '8:30' }, { wake: '8:20' }, { wake: '8:10' }, { wake: '8:00' }, { wake: '8:00' }, { wake: '7:55' },
];

export const asOf = '21 December 2026';

export const habits = [
  { name: 'Getting up', from: '8:30', now: '7:55' },
  { name: 'Going to bed', from: 'midnight, sometimes 2 am', now: '11 pm' },
  { name: 'Walking', from: '10 minutes', now: '20 minutes' },
  { name: 'Sets at the outdoor bars', from: '1', now: '5' },
  { name: 'No eating after nine', from: 'left alone for five weeks', now: 'one evening a week' },
];

export const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
