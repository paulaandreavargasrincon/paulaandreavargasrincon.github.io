# Portafolio — Paula Vargas Rincón

Sitio estático (HTML, CSS y JS sin frameworks), bilingüe ES/EN y publicado con GitHub Pages.

## Cómo editar textos

1. Abre `_src/content.mjs`: allí están **todos** los textos en español (`es`) e inglés (`en`), los proyectos, la experiencia y los enlaces (LinkedIn, TikTok, etc.).
2. Guarda y ejecuta:
   ```bash
   npm install      # solo la primera vez
   npm run build    # regenera index.html y proyectos/*.html
   ```
3. Revisa en local con `npm run serve` (abre http://localhost:4173).
4. Sube los cambios: `git add . && git commit -m "Actualiza textos" && git push`.

## Cómo agregar o cambiar imágenes

1. Pon la imagen original (JPG/PNG) en la carpeta `../_raw/` con un nombre como `proyecto-01.jpg`.
2. Ejecuta `npm run images` (crea versiones WebP optimizadas en `assets/img/`).
3. Usa el nombre (sin extensión) en `_src/content.mjs` y corre `npm run build`.

## Estructura

```
index.html              ← página principal (generada)
proyectos/*.html        ← un caso de estudio por proyecto (generados)
assets/css/main.css     ← sistema de diseño
assets/js/main.js       ← interacciones (idioma, galería, animaciones)
assets/img/             ← imágenes optimizadas
assets/fonts/           ← Bodoni Moda + Hanken Grotesk (locales)
cv/                     ← CV en PDF
_src/                   ← contenido y generador
```
