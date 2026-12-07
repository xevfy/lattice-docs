---
title: Установка
description: Как поставить Lattice на macOS, Linux и Windows — и что делать до первого релиза.
---

## Что нужно

| Платформа | Минимум                                   |
| --------- | ----------------------------------------- |
| macOS     | 12+, Apple Silicon или Intel              |
| Linux     | glibc-дистрибутив, WebKitGTK 4.1           |
| Windows   | 10/11, WebView2 (есть в системе по умолчанию) |

Хаб ставится в пользовательский каталог и не требует прав администратора, кроме случая, когда
выбранная стратегия установки — системный установщик.

## Сборка из исходников

Пакетных релизов пока нет: хаб собирается из исходников.

Нужны Rust 1.85+, Node 22+ и системные зависимости Tauri.

```bash
git clone https://github.com/xevfy/lattice
cd lattice/apps/desktop
npm install
npm run tauri dev      # разработка
npm run tauri build    # бандл в src-tauri/target/release/bundle
```

Ядро отдельно, без UI:

```bash
cargo test --workspace
```

## Где что лежит

| Что                 | macOS                                        | Linux                                  | Windows                          |
| ------------------- | -------------------------------------------- | -------------------------------------- | -------------------------------- |
| Программы           | `~/Applications/Lattice/<id>/<version>`        | `~/.local/share/lattice/apps/<id>/…`     | `%LOCALAPPDATA%\Lattice\apps\<id>\…` |
| Состояние и кэш     | `~/Library/Application Support/lattice`        | `~/.local/share/lattice`                 | `%LOCALAPPDATA%\Lattice`            |

Удаление программы не трогает остальные: каждая версия живёт в своём каталоге.

## Что дальше

- [Каталог и реестр](../registry/) — откуда берётся список проектов.
- [Публикация проекта](../publishing/) — как добавить свой проект.
