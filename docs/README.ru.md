<div align="center">

<img src="../src/img/android-chrome-192x192.png" alt="" width="88">

# i18n Layout Template

**Каркас страницы, который уже говорит на трёх языках.**

Шапка, подвал, меню языков, темы и контрольные точки на чистых HTML, CSS и JavaScript. Без зависимостей и сборки.

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

[![Открыть страницу](https://img.shields.io/badge/Открыть%20страницу-layout--template.d9911.org-1565c0?style=for-the-badge)](https://layout-template.d9911.org/)

![Страница переключается с английского на испанский и русский, затем с тёмной темы на светлую](preview.gif)

</div>

## Что внутри

| | |
| --- | --- |
| **Языки** | Английский, испанский и русский из JSON-файлов; выбор запоминается |
| **Темы** | Светлая, тёмная и системная; системная следует за ОС |
| **Контрольные точки** | Шесть значений ширины от 375 до 1536 px, о смене сообщает событие |
| **Доступность** | Ссылка к содержимому, меню языков с управлением с клавиатуры, `lang` меняется вместе с языком |
| **Клавиши** | <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> — следующий язык, + <kbd>T</kbd> — следующая тема (многие браузеры забирают это сочетание себе) |

## Запуск

Переводы загружаются через `fetch`, поэтому нужен HTTP-сервер:

```bash
git clone https://github.com/d9911/i18n-layout-template.git
cd i18n-layout-template
python3 -m http.server 8000
```

Откройте [http://localhost:8000](http://localhost:8000) и замените содержимое `<main>` в `index.html`.

## Перевести текст

Отметьте элемент ключом и добавьте ключ во все файлы `src/features/language/locales/`:

```html
<h2 data-i18n="greeting">Hello</h2>
```

```json
{ "greeting": "Привет" }
```

Если ключа нет в выбранном языке, на странице появится сам ключ, а в консоли — предупреждение. `{year}` в тексте превращается в текущий год.

## Добавить язык

1. Скопируйте `src/features/language/locales/en.json` в `src/features/language/locales/de.json` и переведите.
2. Добавьте `'de'` в `supportedLanguages` в `src/features/language/i18n-manager.js`.
3. В `index.html` скопируйте один `<option>` в `#language-select` и одну кнопку `.language-menu__option`; поменяйте `data-language`, `data-flag` и название.
4. Для подписи кнопки темы добавьте `de` в `getThemeText()` в `src/features/theme/theme-manager.js`.

## Управление из кода

Менеджеры доступны как глобальные объекты, об изменениях сообщают события на `document`:

```js
i18nManager.setLanguage('es');
i18nManager.getTranslation('welcome_title');
themeManager.setTheme('system'); // light, dark или system
responsiveManager.isMobile();

document.addEventListener('languageChanged', (event) => console.log(event.detail.language));
document.addEventListener('themeChanged', (event) => console.log(event.detail.effectiveTheme));
document.addEventListener('breakpointChanged', (event) => console.log(event.detail.breakpoint));
```

## Как это работает

```mermaid
flowchart LR
  json["JSON-файлы"] --> i18n["I18nManager"] --> texts["элементы с data-i18n"]
  theme["ThemeManager"] --> attr["data-theme у html"]
  width["ResponsiveManager"] --> body["классы у body"]
  i18n -- languageChanged --> theme
```

<details>
<summary>На телефоне</summary>

<img src="mobile.png" alt="На телефоне" width="280">

</details>

## Файлы

```text
wrangler.toml              настройки публикации в Cloudflare
index.html                 разметка и метаданные
src/                       код приложения
  app/                     точка входа, которая соединяет функции, и общие стили
  features/
    language/              переводы: JSON-файл на каждый язык
    theme/                 светлая, тёмная и системная темы
  shared/                  контрольные точки, утилиты
  img/                     иконки
  manifest.webmanifest     манифест
```

Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

## Развёртывание

Cloudflare Pages публикует корень репозитория (`pages_build_output_dir = "."` в `wrangler.toml`).

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).
