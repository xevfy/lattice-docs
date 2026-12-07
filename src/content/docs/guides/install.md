---
title: Установка
description: Сборка Lattice из исходников на macOS, Linux и Windows.
---

## Что нужно

| Платформа | Минимум                                      |
| --------- | -------------------------------------------- |
| macOS     | 12+, Apple Silicon или Intel                 |
| Linux     | glibc-дистрибутив, WebKitGTK 4.1              |
| Windows   | 10/11, WebView2 (есть в системе по умолчанию) |

## Сборка из исходников

Пакетных релизов пока нет: хаб собирается из исходников. Нужны Rust 1.85+, Node 22+ и
системные зависимости Tauri.

```bash
git clone https://github.com/xevfy/lattice
cd lattice/apps/desktop
npm ci
npm run tauri build
```

Готовый бандл — в `src-tauri/target/release/bundle`. Для разработки: `npm run tauri dev`.

## Где что лежит

| Что             | macOS                                    | Linux                                | Windows                              |
| --------------- | ---------------------------------------- | ------------------------------------ | ------------------------------------ |
| Программы       | `~/Applications/Lattice/<id>/<version>`  | `~/.local/share/lattice/apps/<id>/…` | `%LOCALAPPDATA%\Lattice\apps\<id>\…` |
| Состояние и кэш | `~/Library/Application Support/lattice`  | `~/.local/share/lattice`             | `%LOCALAPPDATA%\Lattice`             |

Каждая версия проекта живёт в своём каталоге.

## Дальше

[Каталог и манифест](../registry/) — откуда берётся список проектов.
