# Sitio web de IAGUEI Nicaragua

Catálogo en línea de equipo de protección y seguridad industrial. Los clientes cotizan por WhatsApp.

Es un sitio estático (HTML, CSS y JavaScript). No necesita instalación, base de datos ni compilación: para verlo, abrí `index.html` en el navegador.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `index.html` | La página completa: diseño, menú, inicio, catálogo y fichas |
| `productos.js` | Los productos, las categorías y los productos destacados |
| `dibujos.js` | Dibujos de respaldo para productos sin foto |
| `logo.svg`, `logo-chico.svg` | Logo |
| `fotos/` | Fotos de los productos y del inicio |

## Agregar o cambiar un producto

1. Guardá la foto en `fotos/`, con nombre en minúsculas, sin espacios ni tildes (ejemplo: `guante-de-nitrilo.jpg`).
2. En `productos.js`, copiá un producto parecido, pegalo y cambiá sus datos. El `id` no se puede repetir.
3. Abrí `index.html` para revisar que todo se vea bien antes de subir el cambio.

Los productos destacados están en la lista `DESTACADOS`, al final de `productos.js`.

## Publicar con GitHub Pages

En el repositorio: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)` y **Save**.

---

© IAGUEI Nicaragua. Todos los derechos reservados.
