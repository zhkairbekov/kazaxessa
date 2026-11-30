# kazaxessa — Персональный сайт

Персональный адаптивный сайт стримерши **Kazaxessa (Айя, Team NOVAQ)** на Next.js 16, React 19, TypeScript, Tailwind CSS v4 и Framer Motion.

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Как редактировать контент

Весь контент, ссылки, фотографии, тексты кнопок, факты и подборка YouTube-видео централизованы в одном файле:

- [`src/config/site.ts`](src/config/site.ts)

Чтобы заменить фотографии:

1. Положите новые изображения в `public/images/kazaxessa/`.
2. Обновите пути и `alt`-описания в `src/config/site.ts`.

Чтобы обновить палитру, измените CSS-переменные в `src/app/globals.css` (`:root`) и зеркальные значения в `siteConfig.palette`.

## Интеграция Twitch LIVE-статуса и плеера

Встроенный плеер Twitch работает **сразу из коробки** (хост `parent` подставляется автоматически из `window.location.hostname`).

Чтобы сайт также отображал реальный индикатор **«В эфире»** и актуальное название трансляции/игры (без фейкового статуса):

1. Создайте бесплатное приложение в [Twitch Developer Console](https://dev.twitch.tv/console/apps).
2. Скопируйте `.env.example` в `.env.local` и заполните ключи:

```env
TWITCH_CLIENT_ID=ваш_client_id
TWITCH_CLIENT_SECRET=ваш_client_secret
NEXT_PUBLIC_SITE_URL=https://ваш-домен.kz
```

3. Если сайт доступен на нескольких доменах, укажите их через запятую в `NEXT_PUBLIC_TWITCH_PARENTS`.

Если ключи не указаны, сайт корректно работает без ложного индикатора LIVE и даёт открыть плеер Twitch в один клик.

## Интеграция YouTube

Секция «Видео и моменты» объединяет курируемый список из `src/config/site.ts` с официальным публичным RSS-фидом канала `UCc3hjQ6iQe-TbrqTlrAgDZw` — новые видео подтягиваются автоматически без API-ключей, а при недоступности сети используется локальный список.

## Деплой на Netlify

Проект настроен для zero-config деплоя на Netlify (через официальный автообновляемый OpenNext runtime `@netlify/plugin-nextjs`):

1. В Netlify нажмите **Add new project → Import an existing project** и подключите этот репозиторий.
2. Настройки сборки подтянутся автоматически из `netlify.toml` (`npm run build`, publish `.next`, `NODE_VERSION = 22`).
3. Изображения `next/image` (включая превью YouTube) автоматически оптимизируются через Netlify Image CDN, а API-роуты `/api/twitch` и `/api/youtube` разворачиваются как Netlify Functions.
4. Встроенный плеер Twitch автоматически подставляет текущий домен (`*.netlify.app`, Deploy Preview или ваш кастомный домен) в параметр `parent`.
5. Опционально: для реального статуса «В эфире» добавьте в **Project configuration → Environment variables** переменные `TWITCH_CLIENT_ID` и `TWITCH_CLIENT_SECRET` (область видимости: **Functions** и **Builds**, отметьте как **Contains secret values**) и запустите повторный деплой (изменения переменных на Netlify применяются после нового билда).

## Продакшен-сборка

```bash
npm run build
npm run start
```
