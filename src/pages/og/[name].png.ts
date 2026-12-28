import type { APIRoute } from 'astro';
import { ogImage } from '../../og';
import { getNotes } from '../../lib';

export async function getStaticPaths() {
  const notes = await getNotes();
  return [
    { params: { name: 'home' }, props: { title: 'At 43 I stopped pushing and started with ten minutes.' } },
    { params: { name: 'start-here' }, props: { title: 'Start here: 25 years, three wrong turns' } },
    { params: { name: 'wake-up-earlier' }, props: { title: 'Wake up earlier, ten minutes a week' } },
    ...notes.map((n) => ({ params: { name: n.id }, props: { title: n.data.title } })),
  ];
}
export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props.title)), { headers: { 'Content-Type': 'image/png' } });
