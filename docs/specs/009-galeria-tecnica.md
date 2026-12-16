# 009 — Technical Gallery

## Objetivo

Sección tipo carrusel con fotos/videos cortos (que enlazan a video completo en YouTube), historia y
contenido de servicio técnico — refuerza el posicionamiento técnico de la marca.

## Contenido / datos

- Carrusel mixto: 8 fotos de detalle técnico (talones, suelas de carbono, refuerzos) elegidas de las
  fotos reales del cliente (`src/assets/productos/<modelo>/`, lista en `TechnicalGallery.astro`; se abren
  en el visor grande). Sin video: el cliente pidió quitar el recuadro de "video técnico" (dic 2026).
  Las filas `rol: "detalle"` de `catalogo.json` apuntan a archivos que no existen y no se usan.
- Sin bloque de "servicio técnico": el cliente pidió quitarlo (dic 2026).

## Reglas de marca aplicables

- Mismo lineamiento fotográfico que el resto del sitio: imágenes reales de competición/proceso
  técnico, sin stock genérico que desentone con el tono "artesanal, sin exageraciones".

## Abierto / pendiente

- Nada bloqueante por ahora. Si el cliente consigue videos, se vuelve a sumar el clip al carrusel.
