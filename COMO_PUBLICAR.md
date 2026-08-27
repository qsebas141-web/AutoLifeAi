# Publicar AutoLife AI como app instalable (gratis)

Las notificaciones en segundo plano solo funcionan si la app está servida
desde una URL real (https://...), no abriendo el archivo directo en tu
celular. La forma más fácil y gratuita es **GitHub Pages**.

## Pasos (desde tu celular o computadora)

1. Crea una cuenta en https://github.com si no tienes una.
2. Crea un repositorio nuevo, por ejemplo `autolife-ai` (puede ser público).
3. Sube estos 5 archivos a la raíz del repositorio (botón "Add file" →
   "Upload files" en la web de GitHub):
   - `index.html`
   - `manifest.json`
   - `service-worker.js`
   - `icon-192.png`
   - `icon-512.png`
4. Ve a **Settings → Pages** dentro del repositorio.
5. En "Source", selecciona la rama `main` y carpeta `/ (root)`. Guarda.
6. Espera 1-2 minutos. GitHub te dará un link tipo:
   `https://tu-usuario.github.io/autolife-ai/`
7. Abre ese link **desde Chrome en tu Android**.
8. Te va a aparecer un aviso para activar notificaciones — acéptalo.
9. Luego aparecerá otro aviso para "Instalar" — acéptalo también.
   Esto la agrega a tu pantalla de inicio como app real.

## Verificar que funciona

Escribe en el chat: `recuérdame tomar agua en 2 minutos`, sal de la app
(mándala a segundo plano, no la cierres del todo) y espera. Debería
llegarte una notificación normal de Android.

## Límite honesto

Si Android mata por completo el proceso de Chrome (lo cierras a la
fuerza desde "apps recientes", o el sistema libera memoria tras mucho
tiempo sin usarla), la notificación no puede dispararse — eso solo se
resuelve con un servidor real de "push notifications", que es un
proyecto más grande (backend + credenciales push). Para uso normal del
día a día (app en segundo plano, celular no reiniciado), debería
funcionar bien.
