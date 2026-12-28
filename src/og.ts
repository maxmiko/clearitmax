// Картинки для ссылок (1200×630), собираются при сборке. Тот же мотив, что на главной: ночь и отметка подъёма.
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { july, slow, toMinutes } from './data/log';

const font = (w: 400 | 700) => ({
  name: 'Atkinson', weight: w, style: 'normal' as const,
  data: readFileSync(`${process.cwd()}/src/assets/og/atkinson-${w}.ttf`),
});
const box = (style: object, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const bar = (wake: string) => box({
  flex: 1, height: Math.round(((toMinutes(wake) - 300) / 360) * 205), background: '#14203a', borderBottom: '9px solid #ffc928',
});

export async function ogImage(title: string) {
  const size = title.length > 48 ? 66 : 80;
  const tree = box({ width: '100%', height: '100%', flexDirection: 'column', background: '#f3f5f8', fontFamily: 'Atkinson' }, [
    box({ background: '#14203a', color: '#fff', height: 372, padding: '48px 64px 36px', flexDirection: 'column', justifyContent: 'space-between' }, [
      box({ fontSize: 30, color: '#b9c4da' }, 'clearitmax.com'),
      box({ fontSize: size, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.025em' }, title),
    ]),
    box({ padding: '0 64px', alignItems: 'flex-start', gap: 70 }, [
      box({ flex: 7, gap: 3, alignItems: 'flex-start' }, july.map((w) => bar(w.wake))),
      box({ flex: 6, gap: 3, alignItems: 'flex-start' }, slow.map((w) => bar(w.wake))),
    ]),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: [font(400), font(700)] });
  return new Resvg(svg).render().asPng();
}
