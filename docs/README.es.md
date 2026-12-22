<div align="center">

<img src="../src/img/android-chrome-192x192.png" alt="" width="88">

# i18n Layout Template

**Un esqueleto de página que ya habla tres idiomas.**

Cabecera, pie, menú de idiomas, temas y puntos de ruptura en HTML, CSS y JavaScript puros. Sin dependencias ni compilación.

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

[![Abrir la página](https://img.shields.io/badge/Abrir%20la%20página-layout--template.d9911.org-1565c0?style=for-the-badge)](https://layout-template.d9911.org/)

![La página cambia del inglés al español y al ruso, y después del tema oscuro al claro](preview.gif)

</div>

## Qué incluye

| | |
| --- | --- |
| **Idiomas** | Inglés, español y ruso desde archivos JSON; la elección se recuerda |
| **Temas** | Claro, oscuro y del sistema; este último sigue al sistema operativo |
| **Puntos de ruptura** | Seis anchuras, de 375 a 1536 px, comunicadas con un evento |
| **Accesibilidad** | Enlace para saltar al contenido, menú de idiomas manejable con el teclado, `lang` sigue al idioma elegido |
| **Atajos** | <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> siguiente idioma, + <kbd>T</kbd> siguiente tema (muchos navegadores reservan esta combinación) |

## Inicio

Las traducciones se cargan con `fetch`, así que hace falta un servidor HTTP:

```bash
git clone https://github.com/d9911/i18n-layout-template.git
cd i18n-layout-template
python3 -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000) y sustituye el contenido de `<main>` en `index.html`.

## Traducir un texto

Marca el elemento con una clave y añádela a todos los archivos de `src/features/language/locales/`:

```html
<h2 data-i18n="greeting">Hello</h2>
```

```json
{ "greeting": "Hola" }
```

Si falta una clave en el idioma elegido, se muestra la propia clave y la consola avisa. `{year}` en un texto se convierte en el año actual.

## Añadir un idioma

1. Copia `src/features/language/locales/en.json` a `src/features/language/locales/de.json` y tradúcelo.
2. Añade `'de'` a `supportedLanguages` en `src/features/language/i18n-manager.js`.
3. En `index.html` copia un `<option>` de `#language-select` y un botón `.language-menu__option`; cambia `data-language`, `data-flag` y el nombre.
4. Para el texto del botón de tema añade `de` a `getThemeText()` en `src/features/theme/theme-manager.js`.

## Uso desde tu código

Los gestores son objetos globales y los cambios llegan como eventos en `document`:

```js
i18nManager.setLanguage('es');
i18nManager.getTranslation('welcome_title');
themeManager.setTheme('system'); // light, dark o system
responsiveManager.isMobile();

document.addEventListener('languageChanged', (event) => console.log(event.detail.language));
document.addEventListener('themeChanged', (event) => console.log(event.detail.effectiveTheme));
document.addEventListener('breakpointChanged', (event) => console.log(event.detail.breakpoint));
```

## Cómo funciona

```mermaid
flowchart LR
  json["archivos JSON"] --> i18n["I18nManager"] --> texts["elementos con data-i18n"]
  theme["ThemeManager"] --> attr["data-theme en html"]
  width["ResponsiveManager"] --> body["clases en body"]
  i18n -- languageChanged --> theme
```

<details>
<summary>En el teléfono</summary>

<img src="mobile.png" alt="En el teléfono" width="280">

</details>

## Archivos

```text
wrangler.toml              ajustes de despliegue en Cloudflare
index.html                 marcado y metadatos
src/                       código de la aplicación
  app/                     punto de entrada que conecta las funciones y estilos globales
  features/
    language/              traducciones: un archivo JSON por idioma
    theme/                 temas claro, oscuro y del sistema
  shared/                  puntos de ruptura, utilidades
  img/                     iconos
  manifest.webmanifest     manifiesto web
```

Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

## Despliegue

Cloudflare Pages publica la raíz del repositorio (`pages_build_output_dir = "."` en `wrangler.toml`).

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).
