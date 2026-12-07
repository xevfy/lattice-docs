# lattice-docs

Документация Lattice на [Astro Starlight](https://starlight.astro.build). Публикуется на GitHub Pages.

## Локально

```bash
npm ci
npm run dev     # http://localhost:4321
npm run build   # dist/
```

## Структура

```
src/content/docs/
├── index.mdx           # лендинг
└── guides/
    ├── install.md      # установка
    └── registry.md     # каталог и манифест
```

## Деплой

`main` → GitHub Actions → Pages. Домен задаётся в `site` внутри `astro.config.mjs`.
