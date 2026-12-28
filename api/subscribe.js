// Подписка с подтверждением (double opt-in) через Brevo. Адрес попадает в список только после клика в письме.
// Переменные Vercel: BREVO_API_KEY, BREVO_LIST_ID, BREVO_TEMPLATE_ID. Форма видна при PUBLIC_NEWSLETTER=on.
const SITE = 'https://clearitmax.com';
const page = (status, title, text) => new Response(
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title}</title><body style="font:18px/1.6 system-ui;max-width:34rem;margin:15vh auto;padding:0 1.25rem"><h1>${title}</h1><p>${text}</p><p><a href="/">Back to Clear it, Max</a></p>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
);

export async function POST(request) {
  const { BREVO_API_KEY, BREVO_LIST_ID, BREVO_TEMPLATE_ID } = process.env;
  if (!BREVO_API_KEY || !BREVO_LIST_ID || !BREVO_TEMPLATE_ID) return page(503, 'Sign-up is not open yet', 'You can follow new notes by RSS for now.');

  const form = await request.formData().catch(() => null);
  const email = String(form?.get('email') ?? '').trim();
  const done = Response.redirect(new URL('/check-your-email', request.url), 303);
  if (form?.get('website')) return done; // бот заполнил скрытое поле
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return page(400, 'That email looks wrong', 'Go back and check it for typos.');

  const res = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ email, includeListIds: [Number(BREVO_LIST_ID)], templateId: Number(BREVO_TEMPLATE_ID), redirectionUrl: `${SITE}/welcome` }),
  }).catch(() => null);
  if (!res?.ok) {
    console.error('brevo doi failed', res?.status); // без адреса: персональные данные в логи не пишем
    return page(502, 'That did not go through', 'The mail service did not answer. Please try again in a few minutes.');
  }
  return done;
}
