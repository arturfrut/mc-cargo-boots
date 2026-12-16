# Personalizador de color de la bota

En la ficha de cada modelo, el **primer elemento de la galería** es una bota vectorial en la que
el visitante elige el color de cada zona (capellada, tapa, talón…). Las fotos van debajo y son solo
de previsualización (se abren en el visor grande).

## Cómo se activa para un modelo

Dejar un SVG en `src/assets/personalizador/<id-del-modelo>.svg`. Los ids están en
`docs/catalog/catalogo.json`: `ultra-light-plus`, `ultra-light-stock`, `ultra-light-semicustom`,
`classic-stock`, `classic-semicustom`, `nucleo`, `f4`.

- Un modelo **sin** SVG no muestra nada nuevo: la galería queda como estaba.
- Un SVG por modelo. Aparece solo en los modelos cuyo archivo exista, así que si no querés el
  personalizador en las botas stock (que tienen colorways fijos), simplemente no hagas su SVG.
- No hay que tocar código: el componente lee qué zonas trae el SVG y arma los selectores solo.

## Contrato del SVG

Cualquier SVG que cumpla esto funciona. Lo demás lo resuelve el prompt de `prompts.md`.

1. `viewBox` definido (ej. `0 0 800 500`), **sin** `width`/`height`. Vista lateral, un solo pie.
2. Cuatro grupos, en este orden (de atrás hacia adelante):
   - `<g id="color">`: las zonas pintables.
   - `<g id="sombras">`: formas oscuras con `fill="#000"` y `fill-opacity` (0.15–0.35). Dan volumen.
   - `<g id="luces">`: formas claras con `fill="#fff"` y `fill-opacity`.
   - `<g id="lineas">`: el dibujo de contorno, `fill="none"` y solo `stroke`.
3. Dentro de `#color`, cada zona es un `<g data-zona="...">` con uno o más `<path>`. Zonas válidas:
   `capellada`, `tapa`, `talon`, `refuerzos`, `hebilla`, `suela`. No hace falta usar todas.
4. Los `<path>` de las zonas **no llevan** `fill`, `style` ni `class`: el color lo pone el
   componente en el `<g>` y los hijos lo heredan.
5. Sin `<style>`, sin `<image>` ni imágenes embebidas, sin texto, sin ids duplicados.
6. Las zonas no deben superponerse a medias: lo que tapa otra zona va después en el código.
   Conviene que cubran un poco más que el contorno, porque las líneas se dibujan encima.

`ejemplo-contrato.svg` (en esta carpeta) es un ejemplo mínimo. No es una bota real, solo muestra la
estructura.

## Flujo para preparar un modelo

1. Foto lateral limpia de la bota, fondo liso, buena luz, sin perspectiva exagerada. Ya están
   preparadas en `docs/personalizador/laterales/<id>.jpg` (fondo blanco, 1600 px), una por modelo.
2. Paso A de `prompts.md` (foto → boceto) con un generador de imágenes.
3. Paso B de `prompts.md` (boceto → SVG con zonas) con Claude (acá o en Claude Desktop), adjuntando el boceto y la foto original.
4. Guardar el resultado como `src/assets/personalizador/<id>.svg`.
5. `npm run dev`, abrir `/productos/<id>` y probar cada zona. Si una zona no cambia, casi siempre es
   un `fill` o `style` que quedó en el `<path>` (punto 4 del contrato).

## Pendientes

- **Paleta**: ya usa la carta de colores del cliente escaneada (`src/lib/paleta-colores.json`, 52
  colores con código; generada con `prompt-colores.md`). Los hex son medidas de escáner: los
  espejados (P1, Pel1, D1, Cu1, Li1, F4, Rj4) son provisorios y B1/BF5/B4 salen los tres blancos
  puros. La muestra de la página 53 no tiene código y no se ofrece. Para mejorar los blancos, negros
  y espejados hay que volver a escanear sin ajuste automático de niveles, o que el cliente pase el
  hex a mano (se pisa en el JSON).
- **Zonas por modelo**: ¿la tapa y el talón se eligen por separado en todos los modelos? Hay que
  confirmarlo con el cliente.
- **Enviar la combinación**: la elección de colores todavía no se manda al WhatsApp ni al formulario.
