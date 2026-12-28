// Расчёт плана подъёма. Чистые функции: одни и те же на сборке и в браузере.
export interface Plan { weeks: { wake: number; bed: number }[]; error?: string }
const DAY = 1440;
export const MAX_WEEKS = 52;

export const parse = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return +m[1] * 60 + +m[2];
};
export const show = (min: number) => {
  const x = ((min % DAY) + DAY) % DAY;
  const h = Math.floor(x / 60);
  return `${h % 12 || 12}:${String(x % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};
/** Высоты столбцов мини-графика в %: чем позже подъём, тем длиннее ночь. */
export const heights = (weeks: Plan['weeks']) => {
  const first = weeks[0].wake, last = weeks[weeks.length - 1].wake;
  const span = first - last;
  return weeks.map((w) => 35 + ((w.wake - last) / span) * 60);
};

/** Неделя 1 = как сейчас: сначала привыкаем вставать в одно и то же время. */
export function makePlan(nowT: string, goalT: string, step: number, sleepHours: number): Plan {
  const now = parse(nowT), goal = parse(goalT);
  if (now === null || goal === null) return { weeks: [], error: 'Fill in both times to see the plan.' };
  if (goal >= now) return { weeks: [], error: 'Your goal is not earlier than the time you get up now. Pick an earlier goal.' };
  if (!(step >= 5 && step <= 30)) return { weeks: [], error: 'Pick a step between 5 and 30 minutes.' };
  const count = Math.ceil((now - goal) / step) + 1;
  if (count > MAX_WEEKS) return { weeks: [], error: `That is ${count} weeks. Pick a goal closer to today, get there, and then plan the rest.` };
  const weeks = Array.from({ length: count }, (_, i) => {
    const wake = Math.max(goal, now - i * step);
    return { wake, bed: wake - sleepHours * 60 };
  });
  return { weeks };
}
