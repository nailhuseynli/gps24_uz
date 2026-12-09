# gps24.uz

Сайт GPS24.uz — мониторинг транспорта и контроль топлива в Узбекистане.
Собран на наработках gogps.uz: тот же стек и архитектура, другая визуальная тема и два языка (ru, uz).

## Стек

- Astro 5 (SSR, адаптер `@astrojs/node` standalone) + Tailwind 4
- Контент и интерфейсные строки: `src/i18n/` (ru — по умолчанию без префикса, uz — `/uz/`)
- Форма заявки → Telegram с резервным файлом недоставленных заявок: `src/pages/api/contact.ts`
- Деплой: Coolify, `Dockerfile.coolify`, порт 3000, health check `/api/health/`

## Команды

```sh
npm install
npm run dev        # http://localhost:4321
npm run build
npm run preview
npm run check      # типы
npm test           # vitest
```

## Переменные окружения

- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — куда уходят заявки. Без них `/api/health/` отвечает 503.
- `LEADS_FALLBACK_FILE` — путь к файлу недоставленных заявок (по умолчанию `./data/undelivered-leads.jsonl`, в контейнере том `/app/data`).

## Тема

Палитра и шрифты заданы в `src/styles/global.css` (`@theme`): графит `#0e1116`, сигнальный оранжевый `#ff6a00`,
мятный `#3ddc97` для «живых» данных; заголовки — Unbounded, текст — Manrope (самохостинг из `@fontsource-variable`).
Библиотека блоков описана в `BLOCKS.md`.

## Локаль `en`

Английские тексты остались в файлах контента, но страницы для них не собираются: в `src/i18n/types.ts`
список `locales` содержит только `ru` и `uz`. Полное удаление `en` из контента — отдельная задача.
