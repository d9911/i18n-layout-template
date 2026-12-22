<div align="center">

<img src="src/img/android-chrome-192x192.png" alt="" width="88">

# i18n Layout Template

**A page skeleton that already speaks three languages.**

Header, footer, language menu, themes and breakpoints in plain HTML, CSS and JavaScript. No dependencies, no build.

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

[![Open the live page](https://img.shields.io/badge/Open%20the%20live%20page-layout--template.d9911.org-1565c0?style=for-the-badge)](https://layout-template.d9911.org/)

![The page switches from English to Spanish and Russian, then from the dark theme to the light one](docs/preview.gif)

</div>

## What is inside

| | |
| --- | --- |
| **Languages** | English, Spanish, Russian from JSON files; the choice is remembered |
| **Themes** | Light, dark and system; the system mode follows the OS |
| **Breakpoints** | Six widths, from 375 to 1536 px, reported as an event |
| **Accessibility** | Skip link, a language menu that works from the keyboard, `lang` follows the chosen language |
| **Shortcuts** | <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> next language, + <kbd>T</kbd> next theme (many browsers keep this one for themselves) |

## Start

Translations are loaded with `fetch`, so the page needs an HTTP server:

```bash
git clone https://github.com/d9911/i18n-layout-template.git
cd i18n-layout-template
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000), then replace the content of `<main>` in `index.html`.

## Translate a text

Mark the element with a key and add the key to every file in `src/features/language/locales/`:

```html
<h2 data-i18n="greeting">Hello</h2>
```

```json
{ "greeting": "Hello" }
```

A key missing from the chosen language is shown as the key itself and reported in the console. `{year}` in a text becomes the current year.

## Add a language

1. Copy `src/features/language/locales/en.json` to `src/features/language/locales/de.json` and translate it.
2. Add `'de'` to `supportedLanguages` in `src/features/language/i18n-manager.js`.
3. In `index.html` copy one `<option>` of `#language-select` and one `.language-menu__option` button; change `data-language`, `data-flag` and the name.
4. For the label of the theme button add `de` to `getThemeText()` in `src/features/theme/theme-manager.js`.

## Use it from your code

The managers are global objects, and changes arrive as events on `document`:

```js
i18nManager.setLanguage('es');
i18nManager.getTranslation('welcome_title');
themeManager.setTheme('system'); // light, dark or system
responsiveManager.isMobile();

document.addEventListener('languageChanged', (event) => console.log(event.detail.language));
document.addEventListener('themeChanged', (event) => console.log(event.detail.effectiveTheme));
document.addEventListener('breakpointChanged', (event) => console.log(event.detail.breakpoint));
```

## How it works

```mermaid
flowchart LR
  json["JSON files"] --> i18n["I18nManager"] --> texts["elements with data-i18n"]
  theme["ThemeManager"] --> attr["data-theme on html"]
  width["ResponsiveManager"] --> body["classes on body"]
  i18n -- languageChanged --> theme
```

<details>
<summary>On a phone</summary>

<img src="docs/mobile.png" alt="On a phone" width="280">

</details>

## Files

```text
wrangler.toml              Cloudflare deployment settings
index.html                 markup and metadata
src/                       application code
  app/                     entry point that connects the features, global styles
  features/
    language/              translations: a JSON file per language
    theme/                 light, dark and system themes
  shared/                  breakpoints, utilities
  img/                     icons
  manifest.webmanifest     web app manifest
```

Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

## Deployment

Cloudflare Pages publishes the repository root (`pages_build_output_dir = "."` in `wrangler.toml`).

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

The complete terms are in [LICENSE](LICENSE).
