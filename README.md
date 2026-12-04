# CNN Designer Mobile v0.7 — PWA experimental

## Publicar en GitHub Pages
1. Crear un repositorio independiente llamado `CNN-Designer-Mobile`. GitHub Pages en cuentas Free requiere un repositorio público; comprobar autorización de la empresa antes de publicar cualquier código o marca interna. No publicar archivos de la mina.
2. Descomprimir el ZIP. Subir los archivos que contiene a la raíz de la rama `main`, no el ZIP ni la carpeta contenedora. El archivo `index.html` debe quedar en la raíz. `.nojekyll` es opcional para este paquete sin Jekyll.
3. En Settings → Pages → Build and deployment, Source: Deploy from a branch, Branch: main, Folder: /(root), Save.
4. Cuando Pages muestre la dirección del sitio, abrirla desde Chrome Android mediante HTTPS (no desde Descargas). Activar Enforce HTTPS si aparece disponible.
5. Pulsar Mi ubicación → Activar GPS y permitir ubicación del sitio y de Chrome en Android. El GPS es orientativo; seleccionar el sistema del plano confirmado por Topografía. PSAD56 tiene una transformación regional aproximada; el círculo incluye la precisión informada más una estimación nominal adicional, no una garantía. No usar para replanteo ni decisiones de seguridad u operaciones mineras.
6. Cuando la barra indique Visor disponible sin conexión, utilizar Instalar o el menú de Chrome → Instalar aplicación / Añadir a pantalla de inicio. Probar con modo avión (la recepción GPS depende del dispositivo).

## Archivos y privacidad
- index.html: visor completo derivado de v0.6, sin bibliotecas remotas.
- manifest.webmanifest: configuración de instalación.
- sw.js: almacena solo los archivos estáticos del visor, no los DXF/CSV/XLSX ni coordenadas GPS.
- iconos PNG: icono provisional creado para esta versión.
- Los archivos importados se mantienen en memoria; volver a importarlos al recargar. GitHub sirve el código públicamente, pero el visor no envía archivos ni coordenadas a servidores. El navegador y Android pueden usar sus propios servicios de ubicación.
- La instalación sin conexión depende del almacenamiento del navegador (puede borrarse). Para actualizaciones, cambiar la versión de caché en sw.js junto con los archivos modificados y cerrar/reabrir el visor si fuera necesario.
- DXF ASCII parcial, CSV y XLSX. DWG directo, XLS antiguo y algunas entidades CAD no admitidas. No se modifica la geometría original.
