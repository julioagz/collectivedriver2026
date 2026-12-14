# Collective Drivers · Landing page

Landing de Collective Drivers en Barranquilla, del 1 al 3 de febrero de 2027. El proyecto es estático y la tipografía Barlow Condensed se sirve desde sus archivos locales. Los recursos de la vista de escritorio se recuperaron del PDF de Canva para conservar sus colores, proporciones y recortes.

## Vista local

Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000 --directory site` y abre [localhost:8000](http://localhost:8000).

## Agenda

Edita `site/agenda.json` para llenar la agenda. Las claves `1`, `2` y `3` corresponden al día de febrero. Cada día incluye las tres filas de Canva y cada fila tiene `time` y `activity`. Las celdas vacías conservan su diseño original. Una actualización en este archivo se refleja en escritorio y móvil.

El texto de muestra se conserva según el PDF. Los controles de registro y de idioma de Canva se conservan visualmente. Para habilitarlos se requieren el enlace de registro y el contenido o URL de la versión en español.

## Netlify

Importa el repositorio desde Netlify. El archivo `netlify.toml` establece `site` como directorio de publicación. No requiere un comando de compilación.

## Diseño

- `site/canva-layout.svg` contiene la composición vectorial de escritorio, con textos seleccionables y recursos en `site/assets/`.
- `site/index.html` contiene la composición para móvil y los enlaces internos de escritorio.
- `site/fonts/OFL.txt` incluye la licencia de Barlow Condensed.
