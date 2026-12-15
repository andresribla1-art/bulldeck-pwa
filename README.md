# BullDeck PWA

Carpeta estática: sirve `index.html`, `diagnostico.html`, `sw.js`, `manifest.webmanifest` e `icons/` desde HTTPS (GitHub Pages, Netlify, Cloudflare Pages, o un servidor propio en Alemania).

- Sin backend, sin analítica, sin recursos externos. Los datos viven solo en el dispositivo (localStorage).
- Primera visita con conexión: el service worker guarda todo. Desde entonces carga sin internet.
- Actualizar: al desplegar cambia el hash de `sw.js`; la app muestra el aviso «Actualizar».
- iOS: Safari → Compartir → «Añadir a pantalla de inicio». Android/Chrome: «Instalar app».
- Cabeceras recomendadas en `_headers` (Netlify/Cloudflare). `sw.js` e `index.html` deben ir con `no-cache`.
- Tras subirla abre `/diagnostico.html`: comprueba HTTPS, service worker, manifest, iconos, atajo y caché offline.
- Idioma: automático según el dispositivo (es/en/de); se cambia en Mes → Idioma, moneda y formato.
- Los datos de la app instalada NO son los del navegador/artefacto: exporta una copia en Mes → Copia de seguridad e impórtala.
- Prueba local: `python3 -m http.server 8080` (localhost cuenta como origen seguro).
