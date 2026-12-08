# Our Little Universe

Статический романтический сайт-подарок на React + TypeScript + Vite. Сервер и внешние API не используются. Анимации сделаны на Framer Motion, иконки — Lucide React.

## Запуск

```sh
npm install
npm run dev
```

Production-сборка: `npm run build`.

## Публикация на GitHub Pages

В репозитории откройте **Settings → Pages** и выберите **GitHub Actions** как источник публикации. Workflow `.github/workflows/deploy.yml` соберёт `dist` и опубликует его при push в `main` или `master`. В Vite настроен относительный base path, поэтому проект работает как на `username.github.io/repository/`, так и на корневом `username.github.io/`.

## Где менять содержание

- `src/data/memories.ts` — даты, подписи, истории и пути к фото таймлайна.
- `src/data/gallery.ts` — подписи и пути к снимкам галереи.
- `src/data/letter.ts` — текст письма.

Добавьте фотографии в `public/images/` и укажите путь от корня сайта, например `/images/first-meeting.jpg`, в нужном объекте данных. В галерее и таймлайне оставлены аккуратные заглушки до добавления ваших снимков.

В плеере выбран трек **R U Mine? — Arctic Monkeys**. Поместите легально полученный аудиофайл в `public/music/r-u-mine.mp3`. Плеер начнёт воспроизведение только после нажатия; если файла нет, покажет подсказку и продолжит работу без ошибки.

## Структура

- `src/components/` — секции и переиспользуемые компоненты.
- `src/data/` — редактируемый локальный контент.
- `src/styles/global.css` — палитра, токены и базовые стили.
- `src/styles/animations.css` — общие анимации и reduced-motion режим.
- `src/App.css` — адаптивная композиция секций.
