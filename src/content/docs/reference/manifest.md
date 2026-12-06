---
title: Манифест проекта
description: Поля project.json, стратегии установки и конвенции версий.
---

Манифест — один JSON на проект в репозитории реестра: `projects/<id>.project.json`.
Полная версия с JSON Schema — в `berth-registry/SCHEMA.md`.

```json
{
  "schemaVersion": 1,
  "id": "lyrix",
  "name": "Lyrix",
  "summary": "Текст песен в строке меню macOS",
  "homepage": "https://github.com/xevfy/lyrix",
  "source": "xevfy/lyrix",
  "tags": ["macos", "music"],
  "releases": [
    {
      "version": "1.4.0",
      "channel": "stable",
      "publishedAtMs": 1764547200000,
      "notesUrl": "https://github.com/xevfy/lyrix/releases/tag/v1.4.0",
      "artifacts": [
        {
          "target": { "os": "macos", "arch": "aarch64" },
          "url": "https://github.com/xevfy/lyrix/releases/download/v1.4.0/lyrix-1.4.0-aarch64.zip",
          "sha256": "6c62272e07bb014262b821756295c58c17d571243e0b1c2e6b4b4b8f6f0fa5e3",
          "sizeBytes": 3145728,
          "install": { "type": "portable", "executable": "Lyrix.app/Contents/MacOS/Lyrix" }
        }
      ]
    }
  ]
}
```

## Корень

| Поле            | Обяз. | Правила                                                       |
| --------------- | ----- | ------------------------------------------------------------- |
| `schemaVersion` | да    | `1`; более новая версия схемы не читается                      |
| `id`            | да    | `^[a-z0-9][a-z0-9-]{0,46}[a-z0-9]$`, никогда не меняется        |
| `name`          | да    | 1..80 символов                                                 |
| `summary`       | нет   | до 240 символов, одна фраза                                    |
| `homepage`      | нет   | `https://`                                                     |
| `source`        | нет   | `owner/name`                                                   |
| `tags`          | нет   | `[a-z0-9-]`, до 12, без дублей                                 |
| `releases`      | да    | хотя бы один                                                   |

## Релиз

| Поле            | Обяз. | Правила                                      |
| --------------- | ----- | -------------------------------------------- |
| `version`       | да    | strict semver, без префикса `v`               |
| `channel`       | нет   | `stable` (по умолчанию), `beta`, `nightly`    |
| `publishedAtMs` | нет   | миллисекунды Unix                            |
| `notesUrl`      | нет   | `https://`                                   |
| `artifacts`     | да    | хотя бы один, без повторов `target`          |

## Артефакт

| Поле        | Обяз. | Правила                                                     |
| ----------- | ----- | ----------------------------------------------------------- |
| `target`    | да    | `os`: `macos`/`linux`/`windows`, `arch`: `x86_64`/`aarch64`  |
| `url`       | да    | только `https://`                                           |
| `sha256`    | да    | 64 hex-символа, нижний регистр                              |
| `sizeBytes` | да    | > 0, проверяется до распаковки                              |
| `signature` | нет   | base64, дополнительная подпись артефакта                    |
| `install`   | да    | тег-юнион, см. ниже                                         |

## Стратегии установки

`install.type` — единственное поле, которое меняет поведение. Неизвестный тип — ошибка,
а не «попробуем как-нибудь».

### portable

```json
{ "type": "portable", "stripPrefix": "app-1.2.3/", "executable": "bin/app" }
```

Распаковка архива в каталог версии. `stripPrefix` срезает корневую папку, `executable` —
относительный путь до бинаря. Распаковка отклоняет `..` и абсолютные пути.

### native-installer

```json
{ "type": "native-installer", "format": "msi", "silentArgs": ["/qn", "/norestart"] }
```

`format`: `msi`, `exe`, `pkg`, `dmg`, `deb`, `rpm`, `appimage`. Аргументы передаются массивом,
без shell: `&&`, пайпы и подстановки не работают.

### package-manager

```json
{ "type": "package-manager", "manager": "brew", "package": "xevfy/tap/lyrix" }
```

`manager`: `brew`, `winget`, `scoop`, `apt`, `dnf`, `pacman`. Установку и обновления делает
сам менеджер — хаб только делегирует.

### raw

```json
{ "type": "raw", "executable": "tool" }
```

Одиночный бинарник: кладётся в каталог версии, в `bin/` появляется shim.

## Атомарность

Порядок фиксирован и не настраивается:

```
Download → VerifyChecksum → PrepareStaging → Apply → Activate → Record
```

`Activate` — это `rename` staging-каталога в целевой. Прерванная установка не оставляет
полурабочий каталог, а `Record` выполняется только после успешного `Activate`.
