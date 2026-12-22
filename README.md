# i18n Layout Template

English | [Español](README.es.md) | [Русский](README.ru.md)

i18n Layout Template is a static HTML, CSS, and JavaScript foundation that demonstrates a multilingual, themed, responsive interface.

## Purpose

Provide a reusable page layout with localization, theme controls, responsive utilities, and semantic page landmarks.

## Web address

[layout-template.d9911.org](https://layout-template.d9911.org/)

## Confirmed features

- Loads English, Spanish, and Russian interface text from JSON files.
- Provides a keyboard-accessible language menu and a theme control.
- Supports light, dark, and system theme modes; system mode responds to OS color-scheme changes.
- Includes header, main, footer, and a skip link in the sample page, plus responsive breakpoint detection.

## Use

1. Serve the repository locally or open the deployed page.
2. Use the language menu to change the interface language.
3. Use the theme control to cycle through the available modes.
4. Replace the demonstration content in `index.html` and the JSON text for a derived page.

## Local start

Translations are loaded with `fetch`, so serve the repository over HTTP:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Structure

- `index.html` is the sample page and loads the local runtime files.
- `src/script/core/` contains localization, theme, responsive, and utility code; `src/script/template/` initializes the page.
- `src/i18n/` contains the three JSON language files.
- `src/style/base/`, `src/style/components/`, and `src/style/themes/` contain layout, component, and theme styles; `src/img/` contains local icons and the manifest.

## Internationalization and themes

The i18n manager loads `en`, `es`, and `ru` JSON files. It uses the language stored in local storage when it is supported and otherwise uses English; the user can switch among English, Spanish, and Russian manually. The theme manager persists light, dark, or system mode and observes system color-scheme changes in system mode.

## Deployment

`wrangler.toml` declares `pages_build_output_dir = "."` for the static Pages output.

## Technology

Static HTML, CSS, and browser JavaScript; no package manifest is present in the repository root.

## License

See [LICENSE](LICENSE) for the complete license text and project-specific terms.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.
