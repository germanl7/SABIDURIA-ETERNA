# SABIDURÍA ETERNA

Libro digital de filosofía, conocimiento y reflexiones.

Sitio publicado: https://germanl7.github.io/SABIDURIA-ETERNA/

## Estructura del proyecto

Este proyecto se publica directamente desde la rama `main` mediante GitHub Pages. Por eso, los archivos que carga el navegador permanecen en la raíz: moverlos a carpetas sin actualizar y probar todas sus rutas puede dejar imágenes, estilos, música o la aplicación sin funcionar.

| Archivo o carpeta | Función |
| --- | --- |
| `index.html` | Estructura de la portada, lector, biblioteca, panel de música y controles. |
| `style.css` | Diseño visual, estilos adaptables y animaciones. |
| `script.js` | Capítulos, reflexiones, índice, búsqueda, favoritos, navegación, audio, voz y notificaciones. |
| `sw.js` | Service worker y caché de la aplicación. |
| `manifest.webmanifest` | Configuración de instalación como aplicación web. |
| `push/OneSignalSDKWorker.js` | Service worker de OneSignal. |
| `.github/workflows/reflexion-diaria.yml` | Envío programado de la reflexión diaria. |
| `favicon.svg`, `icon-192.png`, `icon-512.png` | Iconos de la aplicación. |
| `Sabiduría Eterna_ Luz y Reflexión.png` | Imagen de portada que actualmente carga la página. |
| `Musica_1_Parte_*.m4a`, `Musica_2_Parte_*.m4a` | Fragmentos de las dos pistas instrumentales alojadas en el repositorio. |
| `COPYRIGHT.md` | Aviso de derechos de autor y uso. |
| `SECURITY.md` | Recomendaciones de seguridad del proyecto. |
| `robots.txt`, `sitemap.xml` | Indicaciones para buscadores. |

## Contenido editorial

El contenido del libro está definido en el arreglo `paginas` dentro de `script.js`. Allí se encuentran las páginas editoriales, los capítulos y las reflexiones.

- No modificar ni reescribir reflexiones existentes al hacer tareas de mantenimiento.
- Antes de agregar textos, comprobar si ya existen para evitar duplicados.
- Mantener actualizados el número de capítulos mostrado en `index.html` y el contenido real.
- Si cambia el orden o la cantidad de páginas, revisar la migración de favoritos y última página guardada en `script.js`.

## Música

Los fragmentos M4A se cargan desde la raíz mediante rutas definidas en `script.js`. Cada pista se reproduce por partes. No renombrar, mover ni eliminar fragmentos sin actualizar las rutas y probar la reproducción completa.

Los archivos de audio representan una parte considerable del tamaño del repositorio. El service worker no puede guardar respuestas HTTP parciales (206), por lo que no se debe prometer reproducción sin conexión de todas las pistas.

## Notificaciones

El workflow `.github/workflows/reflexion-diaria.yml` está programado para las 23:00 UTC, equivalentes a las 18:00 en Colombia.

El secreto `ONESIGNAL_REST_API_KEY` debe configurarse en GitHub Actions Secrets. Nunca incluir la clave privada en archivos del sitio, commits, registros ni mensajes.

La aplicación usa el identificador público de la aplicación OneSignal en `index.html` y en el workflow. Si se cambia, ambos lugares deben seguir coincidiendo.

## Publicación y mantenimiento seguro

1. Revisar los cambios antes de confirmarlos.
2. No cambiar la paleta dorada mate, la portada ni la composición aprobada sin autorización.
3. No mover recursos que tengan rutas relativas o absolutas sin actualizar todas sus referencias.
4. Actualizar el nombre de caché en `sw.js` cuando cambien archivos que deban renovarse en los dispositivos.
5. Esperar a que el workflow de GitHub Pages termine con resultado correcto.
6. Probar la portada, apertura del libro, índice, búsqueda, favoritos, navegación, audio, lectura en voz alta y notificaciones después de cada cambio funcional.

## Nota sobre archivos antiguos

Se conservan los recursos gráficos que no son cargados por la portada actual. No se eliminan hasta confirmar su procedencia y que no sean necesarios como originales o copias de respaldo.
