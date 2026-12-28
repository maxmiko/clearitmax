# clearitmax.com

Astro, статика, деплой на Vercel при каждом push (PR: превью, `main`: прод).

    npm run dev      # черновики видны
    npm run build

## Где что менять

| Что | Файл |
|---|---|
| Цифры на главной (раз в неделю, только факт) | `src/data/log.ts` |
| Карта вопросов на главной | `src/data/questions.ts` |
| Заметка | `src/content/notes/<slug>.md` |
| Start here | `src/content/start-here.md` |
| Планировщик подъёма | `src/plan.ts` (расчёт), `src/pages/wake-up-earlier.astro` |
| Картинки для ссылок | собираются сами из заголовков, `src/og.ts` |

## Подписка (выключена, пока не готов Brevo)

Форма, обработчик `api/subscribe.js` и раздел в Privacy уже есть. Включить:

1. Brevo: список контактов, подтверждённый домен отправителя, шаблон письма double opt-in (в кнопке ссылка `{{ params.DOIurl }}`).
2. Переменные в Vercel (Production): `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_TEMPLATE_ID`,
   `PUBLIC_CONTACT_EMAIL` (показывается на /privacy, требование GDPR), `PUBLIC_NEWSLETTER=on`.
3. Передеплой и проверка: подписаться самому, получить письмо, нажать ссылку, попасть на /welcome.

Без `PUBLIC_CONTACT_EMAIL` сборка с включённой подпиской остановится, это нарочно.
