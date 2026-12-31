<div align="center">

# BEHRINGER LIVE // RIG 26

**Концертный DAWless-сетап чисто из железа Behringer — интерактивный лендинг и гид**

[English](./README.md) · [**Русский**](./README.ru.md)

[![CI](https://github.com/ALEVOLDON/behringer-live-rig/actions/workflows/ci.yml/badge.svg)](https://github.com/ALEVOLDON/behringer-live-rig/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5e1a.svg)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Сборка-Без%20зависимостей-22d37f.svg)](#локальный-запуск)
[![Языки](https://img.shields.io/badge/Языки-RU%20%2F%20EN-f3f4f6.svg)](#возможности)
[![Web Audio](https://img.shields.io/badge/Звук-Web%20Audio%20API-ff5e1a.svg)](#возможности)

<br>

![BEHRINGER LIVE // RIG 26 — Тёмный аппаратный лайв-сетап](./assets/og-preview.jpg)

</div>

---

Двуязычный (`RU / EN`), адаптированный под мобильные устройства лендинг про **монобрендовый концертный DAWless-сетап из инструментов Behringer** — от тихого настольного джема в наушниках до фестивального 4U-рэка с резервными SD-подложками.

Сделан **без фреймворков и сборщиков**: чистые HTML5, CSS3, ES6+ JavaScript, Web Audio API и **22 проверенные официальные ссылки на `behringer.com`**.

## Демо

- **GitHub Pages:** [https://alevoldon.github.io/behringer-live-rig/](https://alevoldon.github.io/behringer-live-rig/)

## Возможности

- **Два языка (`RU / EN`):** мгновенный переключатель в шапке с сохранением в `localStorage` (`blive_lang`). Переводит навигацию, Hero, карточки и модальное окно разбора, SVG-схему, карту каналов XR18, FX, все четыре сборки, подписи секвенсора, честный вердикт и мета-теги.
- **3D-карусель ядра клубного сетапа (`7` приборов):** горизонтальная scroll-snap карусель с нативным scroll-driven 3D-эффектом глубины и поворота, стрелками `← / →`, счётчиком `01 / 07`, точками-индикаторами, драгом мышью, фильтрами по ролям, прямыми официальными ссылками и нативным `<dialog closedby="any">`.
- **Интерактивная схема коммутации (`#routing`):** три доступные вкладки с поддержкой `hidden="until-found"`:
  - `CLOCK / MIDI` — горизонтальная SVG-схема на десктопе/планшете (`> 760px`) и нативное вертикальное дерево на мобильных (`<= 760px`) от мастер-клока `BCR32` к `RD-9`, `Edge`, `Pro-800` / `DeepMind 12D`, `TD-3-MO` / `Grind` и `Spice`.
  - `AUDIO → XR18` — поканальная карта микшера с отдельным каналом кика (`CH 01`).
  - `САЙДЧЕЙН & FX` — настройки компрессора, длинного hall-реверба и стерео-дилея под `132 BPM`.
- **Лёгкая 3D-графика и GSAP-анимация (`motion.js`):** 3D-сетка звуковой волны и орбитальные кольца на Canvas в Hero (реакция на мышь и секвенсор, статичный кадр при `prefers-reduced-motion: reduce`), плюс хореография на **GSAP 3 + ScrollTrigger** (появление Hero, оранжевый скролл-прогресс в шапке, каскадное появление секций, параллакс фото-баннеров, magnetic-кнопки, 3D-tilt карточек и плавный `<dialog>`).
- **16-шаговый грув-секвенсор (`#groove`):** встроенное Web Audio превью (Play/Stop, BPM `118–142`, резонансный фильтр `ACID CUTOFF`, мьюты дорожек, редактирование шагов).
- **Мобильная версия (`360px`–`390px+`):** бургер-меню, вертикальное дерево `CLOCK / MIDI` (без неудобного свайпа SVG), `44px` touch-кнопки в секвенсоре, `touch-action: pan-x pan-y` на горизонтальных скроллерах и ноль оверфлоу страницы.
- **Превью для ссылок и favicon:** фирменная карточка `1200×630` Open Graph / Twitter Card (`assets/og-preview.jpg`) и встроенный SVG-favicon.
- **Блок «О проекте» (`#about`):** компактное описание гида, ссылки на GitHub-репозиторий и релиз `v1.2.0`, метаданные (`MIT`, стек, автор) и дисклеймер независимого фанатского проекта.
- **Готовность для AI-агентов:** в репозитории лежат `AGENTS.md`, скиллы в `.agents/skills/` и lifecycle-хуки в `.agents/hooks.json`.

## Четыре сборки

| Уровень | Сцена / задачи | Состав |
| :--- | :--- | :--- |
| **01 // ДОМ** | Настольные джемы, наушники, запись в DAW | [RD-6](https://www.behringer.com/en/products/0704-AAI), [Crave](https://www.behringer.com/en/products/0718-AAJ), [JT-4000M Micro](https://www.behringer.com/en/products/0722-ACI) / [Pro-VS Mini](https://www.behringer.com/en/products/0722-ABF), опционально [Edge](https://www.behringer.com/en/products/0718-ABM), [UMC404HD](https://www.behringer.com/en/products/0805-AAT) |
| **02 // РЮКЗАК** | Бары, стримы, ручная кладь | [RD-9](https://www.behringer.com/en/products/0704-AAB) ([RD-6](https://www.behringer.com/en/products/0704-AAI) / [RD-8](https://www.behringer.com/en/products/0704-AAO)), [Edge](https://www.behringer.com/en/products/0718-ABM), [Grind](https://www.behringer.com/en/products/0718-ACI), [TD-3-MO](https://www.behringer.com/en/products/0718-ABX), [FLOW 8](https://www.behringer.com/en/products/0603-AEW) *(альт.: [Xenyx 1202SFX](https://www.behringer.com/en/products/0601-AHS) + [FX2000](https://www.behringer.com/en/products/0828-AAG))* |
| **03 // КЛУБ (БАЗА)** | Клуб до 800–1000 человек | [BCR32](https://www.behringer.com/en/products/0715-AAW), [RD-9](https://www.behringer.com/en/products/0704-AAB), [Edge](https://www.behringer.com/en/products/0718-ABM), [Spice](https://www.behringer.com/en/products/0718-ACD), [TD-3-MO](https://www.behringer.com/en/products/0718-ABX) / [Grind](https://www.behringer.com/en/products/0718-ACI), [Pro-800](https://www.behringer.com/en/products/0718-ABF) / [DeepMind 12D](https://www.behringer.com/en/products/0718-AAA), [XR18](https://www.behringer.com/en/products/0605-AAD) |
| **04 // ФЕСТИВАЛЬ** | Туринг, 4U флайт-кейс, большая сцена | [WING Rack](https://www.behringer.com/en/products/0604-AAE), [BCR32](https://www.behringer.com/en/products/0715-AAW), [RD-9](https://www.behringer.com/en/products/0704-AAB), [LM Drum](https://www.behringer.com/en/products/0704-AAC), [RD-78](https://www.behringer.com/en/products/0704-AAR), [Edge](https://www.behringer.com/en/products/0718-ABM), [Spice](https://www.behringer.com/en/products/0718-ACD), [Wave](https://www.behringer.com/en/products/0722-ABD), [DeepMind 12D](https://www.behringer.com/en/products/0718-AAA) |

## Локальный запуск

Можно открыть `index.html` напрямую в браузере или поднять локальный сервер:

```powershell
python -m http.server 4173 --directory .
```

Затем открыть `http://127.0.0.1:4173/`.

## Тесты и проверки

Требуется **Node.js 22+** (используется встроенный `node:test`, без npm-зависимостей):

```powershell
# Проверка синтаксиса JS
node --check i18n.js
node --check app.js
node --check motion.js

# 17 smoke-тестов (паритет i18n, локальные ассеты, URL Behringer, OG-теги, карусель, GSAP, мобильные и a11y-защиты)
node --test tests/smoke.test.mjs

# Живая проверка всех 22 официальных ссылок Behringer (HTTP 200 + реальный <title>)
powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1
```

## Структура проекта

```text
.
├── index.html          # Семантическая разметка, SVG-схема, 4 сборки, <dialog>
├── styles.css          # Тёмная индустриальная дизайн-система и мобильная адаптация
├── i18n.js             # Полный словарь RU / EN
├── app.js              # Каталог, фильтры, вкладки, диалог, Web Audio секвенсор
├── motion.js           # Лёгкая 3D-волна в Hero и 3D-tilt карточек на десктопе
├── assets/             # Редакционные 16:9 визуалы + превью 1200×630 og-preview.jpg
├── tests/
│   └── smoke.test.mjs  # Smoke-тесты без зависимостей
├── .github/workflows/
│   └── ci.yml          # GitHub Actions (синтаксис + smoke-тесты)
├── .agents/            # Скиллы и lifecycle-хуки для Antigravity
├── AGENTS.md           # Постоянная память и правила проекта
├── README.md           # Документация на английском
├── README.ru.md        # Документация на русском
└── LICENSE             # Лицензия MIT
```

## Честные ограничения

- **FX2000** **не синхронизируется по MIDI Clock** — для меняющихся BPM лучше сохранять дилеи пресетами в миллисекундах или использовать встроенные DSP-эффекты `XR18` / `WING Rack`.
- У Behringer нет полноценного аналога Octatrack/Digitakt (лайв-сэмплер/лупер с таймстретчем и стемами) — на переходах выручают длинные реверб/дилей посылы на `XR18` / `WING Rack`.

## Лицензия

MIT License — см. [LICENSE](./LICENSE).
