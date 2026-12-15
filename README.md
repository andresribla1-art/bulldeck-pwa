# BullDeck PWA

Carpeta estática: sirve `index.html`, `diagnostico.html`, `sw.js`, `manifest.webmanifest`, `icons/` y `splash/` desde HTTPS.

## GitHub Pages (https://usuario.github.io/bulldeck-pwa/)
- Sube el CONTENIDO de esta carpeta a la raíz del repositorio `bulldeck-pwa` (rama `main`, Pages en «Deploy from a branch» → `/ (root)`). `.nojekyll` evita que Jekyll toque los archivos.
- Todas las rutas son relativas (`./`, `icons/...`, `sw.js`): funcionan en la subruta `/bulldeck-pwa/` sin cambios.
- Pages ignora `_headers` y sirve con caché de 10 min. No afecta: el service worker se revisa sin caché HTTP (`updateViaCache: none`) y la instalación usa `cache: reload`.
- Tras subirla abre `/bulldeck-pwa/diagnostico.html`: comprueba HTTPS, service worker, manifest, iconos y caché offline.

## iPhone (Safari)
1. Abre la dirección en **Safari** (no en el navegador interno de otra app).
2. Compartir → «Añadir a pantalla de inicio». Se abre a pantalla completa, con su icono y pantalla de arranque.
3. Abre la app instalada una vez con conexión: ahí se guarda para uso sin conexión.
- Los datos de la app instalada NO son los de Safari: es un almacenamiento aparte. Exporta una copia en Mes → Datos e impórtala en la app instalada.
- Actualizar: al subir una versión nueva, la app muestra un aviso fijo «Hay una versión nueva de BullDeck» en Hoy. Tus datos no cambian al actualizar.

## Principios
- Sin backend, sin analítica, sin recursos externos. Los datos viven solo en el dispositivo (localStorage).
- Android/Chrome: «Instalar app». Prueba local: `python3 -m http.server 8080` (localhost cuenta como origen seguro).
- Idioma: automático según el dispositivo (es/en/de); se cambia en Mes → Idioma, moneda y formato.
