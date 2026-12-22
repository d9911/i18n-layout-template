# i18n Layout Template

[English](README.md) | Español | [Русский](README.ru.md)

i18n Layout Template es una base estática de HTML, CSS y JavaScript que demuestra una interfaz multilingüe, con temas y adaptable.

## Propósito

Proporcionar un diseño de página reutilizable con localización, controles de tema, utilidades adaptables y regiones semánticas de página.

## Dirección web

[layout-template.d9911.org](https://layout-template.d9911.org/)

## Funciones confirmadas

- Carga el texto de interfaz en inglés, español y ruso desde archivos JSON.
- Proporciona un menú de idioma accesible por teclado y un control de tema.
- Admite los modos de tema claro, oscuro y del sistema; el modo del sistema responde a cambios del esquema de color del sistema operativo.
- Incluye encabezado, contenido principal, pie y enlace para saltar en la página de ejemplo, además de detección de puntos de corte adaptables.

## Uso

1. Sirve el repositorio localmente o abre la página desplegada.
2. Usa el menú de idioma para cambiar el idioma de la interfaz.
3. Usa el control de tema para recorrer los modos disponibles.
4. Sustituye el contenido de demostración en `index.html` y el texto JSON para una página derivada.

## Inicio local

Las traducciones se cargan con `fetch`; por ello, sirve el repositorio mediante HTTP:

```bash
python3 -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000).

## Estructura

- `index.html` es la página de ejemplo y carga los archivos de ejecución locales.
- `src/script/core/` contiene código de localización, tema, adaptación y utilidades; `src/script/template/` inicializa la página.
- `src/i18n/` contiene los tres archivos JSON de idiomas.
- `src/style/base/`, `src/style/components/` y `src/style/themes/` contienen estilos de diseño, componentes y temas; `src/img/` contiene iconos locales y el manifiesto.

## Internacionalización y temas

El gestor i18n carga los archivos JSON `en`, `es` y `ru`. Usa el idioma guardado en el almacenamiento local cuando es compatible y, de otro modo, usa inglés; la persona usuaria puede cambiar manualmente entre inglés, español y ruso. El gestor de temas conserva el modo claro, oscuro o del sistema y observa cambios del esquema de color del sistema en modo del sistema.

## Despliegue

`wrangler.toml` declara `pages_build_output_dir = "."` para la salida estática de Pages.

## Tecnología

HTML estático, CSS y JavaScript de navegador; no hay manifiesto de paquetes en la raíz del repositorio.

## Licencia

Consulta [LICENSE](LICENSE) para el texto completo de la licencia y los términos específicos del proyecto.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.
