# Club Ciclista Bidebieta

Web de la grupeta de Basauri en [castellano](https://www.clubciclistabidebieta.com/) y [euskera](https://www.clubciclistabidebieta.com/eu/). GitHub Pages publica los archivos de la raíz de `main` en el dominio de `CNAME`.

## Probar la web

Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1`. Revisa [la portada](http://127.0.0.1:8000/), [la versión en euskera](http://127.0.0.1:8000/eu/) y [la página de error](http://127.0.0.1:8000/404.html). Los recursos usan rutas desde la raíz.

## Mantener las dos versiones

- Actualiza los textos en `index.html` y `eu/index.html`. Las dos versiones comparten `style.css`, `icons.svg` y `menu.js`.
- Al cambiar de temporada, revisa el año en `salidas.js`, las dos portadas y `404.html`. Comprueba sin iniciar sesión los enlaces a las pestañas de rutas, marchas y kilometraje.
- Si cambian las URL o la foto de portada, revisa `sitemap.xml`, los metadatos de las dos páginas y sus datos estructurados.
- Conserva las licencias de Barlow y DM Sans junto a los archivos de las fuentes.

## Salidas y tiempo

`salidas.js` toma el enlace de `#salidas` y consulta cada 15 minutos las columnas A a F de la pestaña de los domingos. Las columnas contienen el número, la fecha (`7-feb`), la hora (`9:00`), los kilómetros, el desnivel en metros y el recorrido. Los dobles asteriscos marcan el avituallamiento. Para una segunda salida el mismo día se pueden dejar vacías las dos primeras celdas.

La próxima salida se selecciona cada minuto según la hora de Basauri. Las rutas de los sábados sin fecha se consultan aparte. Si falla la consulta, queda disponible el enlace a la hoja. `tiempo.js` muestra el tiempo actual en Urbi y la previsión de lluvia por horas de Open-Meteo.

## Fotos e iconos

La portada adapta una foto de archivo con el maillot de 2027. El original se conserva en el historial de Git en `0b85129:bidebieta.jpg`. Las dos versiones WebP se usan en la web y `bidebieta.jpg` se usa al compartir el enlace.

Los originales del maillot y del logotipo de Basauri se guardan en `_originales/`. La web muestra `maillot.webp` y `basauri.png`.

En macOS, ejecuta `swift _originales/iconos.swift` desde la raíz para generar los iconos de Android y Apple a partir del maillot y los PNG pequeños y el ICO a partir de `favicon.svg`. Al cambiar los iconos, actualiza su versión en las tres páginas HTML y en `site.webmanifest`.
