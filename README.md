# lattice-docs

Документация Lattice на [Astro Starlight](https://starlight.astro.build). Публикуется на GitHub Pages.

## Локально

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

## Структура

```
src/content/docs/
├── index.mdx           # лендинг
├── guides/
│   ├── install.md      # установка
│   ├── registry.md     # каталог и реестр
│   └── publishing.md   # как добавить проект
├── reference/
│   └── manifest.md     # поля манифеста
├── architecture.md
└── faq.md
```

## Правила текста

- Одна страница — одна задача. Не смешивать «как поставить» и «как устроено».
- Команды копируются как есть, без плейсхолдеров вида `<тут>`, если без них можно обойтись.
- Внутренние ссылки — абсолютными путями (`/guides/install/`), без `.md`.
- Правки схемы манифеста идут вместе с PR в `lattice-registry`: версия схемы одна на всё.

## Деплой

`main` → GitHub Actions → Pages. Домен задаётся в `site` внутри `astro.config.mjs`.
