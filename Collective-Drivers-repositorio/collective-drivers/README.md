# Collective Drivers · Landing page

Landing de Collective Drivers en Barranquilla, del 1 al 3 de febrero de 2027. El proyecto es estático y la tipografía Barlow Condensed se sirve desde sus archivos locales. Los recursos de la vista de escritorio se recuperaron del PDF de Canva para conservar sus colores, proporciones y recortes.

## Vista local

Desde esta carpeta, ejecuta `python3 -m http.server 8000 --directory site` y abre [localhost:8000](http://localhost:8000).

## Agenda

Edita `site/agenda.json` para llenar la agenda. Las claves `1`, `2` y `3` corresponden al día de febrero. Cada día incluye las tres filas de Canva y cada fila tiene `time` y `activity`. Las celdas vacías conservan su diseño original. Una actualización en este archivo se refleja en escritorio y móvil.

El texto de muestra se conserva según el PDF.

## Enlaces

Edita `site/site-links.json`. Completa `registrationUrl` con el enlace del formulario para habilitar todos los botones “I want to participate” y “Sign up”. Completa `spanishUrl` con el enlace a la versión en español para activar “ES”. Deja cada valor vacío hasta que tengas su destino.

## Netlify

Importa el repositorio desde Netlify. La configuración de publicación apunta a `site` dentro de esta carpeta. No requiere un comando de compilación.

## Diseño

- `site/canva-layout.svg` contiene la composición vectorial de escritorio, con textos seleccionables y recursos en `site/assets/`.
- `site/index.html` contiene la composición para móvil y los enlaces internos de escritorio.
- `site/fonts/OFL.txt` incluye la licencia de Barlow Condensed.
