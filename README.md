# Patch Notes de Nosotros · v0.3.0

Sitio estático para celebrar los 3 meses de **Alexander & Jennyfer**: una terminal que arranca
como `setup()`, se vuelve cálida y humana, y termina en un plan de cita real.

- **Stack:** Vite 7 + React 19 + TypeScript (sin CSS framework, sin fuentes externas).
- **Salida:** `dist/` lista para GitHub Pages (rutas relativas, `base: './'`).
- **URL:** https://xeliotk.github.io/patch-notes-de-nosotros/

## Estructura

| Sección | Qué hace |
| --- | --- |
| `setup()` (hero) | Boot estilo Arduino, contador de días/meses y botón `run()` que enciende la luz y reproduce el video del abrazo. |
| `assets/recuerdos` | Galería con filtros (`todo`, `los dos`, `caos`), 10 videos y 28 fotos optimizadas; lightbox con teclado. |
| `git log()` | 4 hitos expandibles con diff "antes vs. ahora". |
| `analogRead(A0)` | Medidor de ánimo: cambia el color de acento y la frase. |
| `deploy()` | Plan de cita con botón de confirmar y descarga de `.ics`. |
| Easter eggs | `console.log` en DevTools, comentario en el HTML y triple clic en el LED (Pin <3). |

Detalles de diseño: indicador `Pin <3 · HEARTBEAT` y `SERIAL: OK` que reaccionan al cursor y
al clic, materiales translúcidos (`backdrop-filter`), tipografía del sistema con tracking
óptico y soporte para `prefers-reduced-motion`, `prefers-reduced-transparency` y
`prefers-contrast`.

## Editar contenido

Casi todo el texto vive en [`src/content.ts`](src/content.ts):

- `SITE.startDate` — primer día juntos. Con `2026-09-21`, el 19 dic 2026 es el **día 90** (3 meses).
- `PHOTOS` / `VIDEOS` — captions, etiquetas (`nosotros` o `caos`) y marca `both` para el badge «los dos».
- `MILESTONES` — hitos del `git log`.
- `MOODS` — ánimos, colores y frases del `analogRead()`.
- `PLAN` — cita, lugar, fecha y nombre del `.ics`.

## Medios

Los archivos originales están en `/mnt/Disco/Descargas` (no se versionan). El script
[`scripts/prepare-media.sh`](scripts/prepare-media.sh) genera las versiones web en
`public/media/` (WebP para fotos, MP4 H.264 sin audio para videos, posters WebP) y solo hay que
tocar las listas `PHOTOS` / `VIDEOS` para cambiar la selección.

## Desarrollo y deploy

```bash
npm install
npm run dev        # servidor local
npm run build      # genera dist/
npm run deploy     # build + publica en la rama gh-pages
```

`npm run deploy` usa `gh-pages` y requiere permisos de escritura en el repo
(`git@github.com:XelioTK/patch-notes-de-nosotros.git`).
