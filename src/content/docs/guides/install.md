---
title: Установка
description: Как поставить Berth на macOS, Linux и Windows — и что делать до первого релиза.
---

## Что нужно

| Платформа | Минимум                                   |
| --------- | ----------------------------------------- |
| macOS     | 12+, Apple Silicon или Intel              |
| Linux     | glibc-дистрибутив, WebKitGTK 4.1           |
| Windows   | 10/11, WebView2 (есть в системе по умолчанию) |

Хаб ставится в пользовательский каталог и не требует прав администратора, кроме случая, когда
выбранная стратегия установки — системный установщик.

## Пакетный релиз

Пока первый релиз не опубликован, раздел описывает целевой сценарий:

```bash
# macOS (Apple Silicon)
brew install --cask xevfy/tap/berth

# Windows
winget install xevfy.Berth

# Linux
curl -fsSL https://github.com/xevfy/berth/releases/latest/download/berth-x86_64.AppImage -o berth
chmod +x berth && ./berth
```

После установки приложение появляется в меню приложений и в `~/.local/bin` (Linux) как `berth`.

## Сборка из исходников

Нужны Rust 1.85+, Node 22+ и системные зависимости Tauri.

```bash
git clone https://github.com/xevfy/berth
cd berth/apps/desktop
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
| Программы           | `~/Applications/Berth/<id>/<version>`        | `~/.local/share/berth/apps/<id>/…`     | `%LOCALAPPDATA%\Berth\apps\<id>\…` |
| Состояние и кэш     | `~/Library/Application Support/berth`        | `~/.local/share/berth`                 | `%LOCALAPPDATA%\Berth`            |

Удаление программы не трогает остальные: каждая версия живёт в своём каталоге.

## Что дальше

- [Каталог и реестр](/guides/registry/) — откуда берётся список проектов.
- [Публикация проекта](/guides/publishing/) — как добавить свой проект.
