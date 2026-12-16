# Prompts para preparar el arte de cada bota

Dos pasos, uno por modelo. Hacerlos con la **misma foto lateral** de la bota.

> Importante: Claude no genera imágenes, pero sí **lee** una imagen y **escribe** el SVG a mano
> mirándola. Por eso el paso A (boceto) se hace con un generador de imágenes (ChatGPT, Gemini,
> Midjourney…) y el paso B con Claude. Si la foto ya es limpia, se puede saltar el paso A y darle
> la foto directo a Claude en el paso B (sale peor en botas con muchos detalles).

---

## Paso A — Foto → boceto simplificado (generador de imágenes)

Adjuntar la foto y pegar:

```
Convertí esta foto de una bota de patín de velocidad en un dibujo técnico de producto,
vista lateral exacta, mismo encuadre y misma proporción que la foto.

Estilo:
- Ilustración vectorial plana tipo "flat sketch" de diseño industrial de calzado.
- Solo líneas de contorno negras de grosor parejo (sin degradés, sin texturas, sin sombras
  fotográficas ni reflejos), sobre fondo blanco liso.
- Simplificá: sin cordones realistas, sin costuras diminutas, sin marcas de uso ni arrugas.
  Conservá solo las divisiones que separan zonas de color: capellada, tapa (punta),
  talón, refuerzos termoplásticos, hebilla/cierre y suela.
- Cada zona debe quedar como una forma cerrada y bien delimitada, con líneas que no se
  corten ni queden abiertas.
- Mostrá únicamente la bota (sin patín/chasis, sin ruedas, sin pie, sin fondo, sin texto ni
  marcas de agua).
- Después, en una segunda imagen con el mismo dibujo, rellená cada zona con un color plano
  distinto y muy contrastado (sin sombras) para que se vea claramente cómo se divide.

No inventes partes que no estén en la foto ni cambies la forma de la bota.
```

Revisar el resultado: las zonas tienen que estar bien cerradas y la forma tiene que coincidir con
la foto. Si no, repetir. Una buena imagen en este paso ahorra casi todo el trabajo del paso B.

---

## Paso B — Boceto → SVG con zonas (Claude)

Adjuntar el boceto (y la foto original como referencia de forma y proporciones) y pegar. Cambiar
`<ID-DEL-MODELO>`.

```
Quiero que dibujes un SVG de esta bota de patín (vista lateral) para un personalizador de color
de una web. Adjunto el boceto y la foto original. Seguí la forma del boceto con la mayor fidelidad
posible, escribiendo el SVG a mano con <path> (no incrustes imágenes ni uses <image>).

CONTRATO OBLIGATORIO del SVG (si algo no se cumple, la web no funciona):

1. <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"> sin width ni height.
   La bota debe ocupar bien el área, centrada, con un margen chico.
2. Cuatro grupos, en este orden exacto:
   <g id="color">   zonas pintables
   <g id="sombras"> formas oscuras: fill="#000" fill-opacity entre 0.15 y 0.35, sin stroke
   <g id="luces">   formas claras:  fill="#fff" fill-opacity entre 0.2 y 0.4,  sin stroke
   <g id="lineas">  contornos: fill="none" stroke="#111" stroke-width="2.5"
                    stroke-linejoin="round" stroke-linecap="round"
3. Dentro de #color, una zona por cada parte distinta de color, como
   <g data-zona="NOMBRE"><path d="..."/></g>
   Nombres permitidos (solo estos): capellada, tapa, talon, refuerzos, hebilla, suela.
   - capellada: el cuerpo principal de la bota
   - tapa: la punta/refuerzo delantero
   - talon: el refuerzo de talón
   - refuerzos: refuerzos termoplásticos laterales/de tobillo
   - hebilla: la hebilla/cierre
   - suela: la suela de carbono
   Usá solo las zonas que realmente se vean separadas en la bota. Una zona puede tener
   varios <path> dentro del mismo <g>.
4. Los <path> dentro de #color NO llevan fill, style, class ni stroke. El color lo pone el
   código desde el <g data-zona>.
5. Pintá de abajo hacia arriba: primero la zona grande (capellada) y encima las zonas más
   chicas (tapa, talón, refuerzos, hebilla). La suela, abajo. Hacé que las zonas se pisen
   un poco (1–2 px) en los bordes para que no queden huecos blancos entre ellas.
6. Sin <style>, sin <defs> con degradés, sin texto, sin filtros, sin ids repetidos,
   sin transform complicados. Coordenadas con 1 decimal como máximo.
7. #sombras: unas pocas formas que den volumen (debajo del cuello, zona del talón, borde de
   la suela, interior de la boca). #luces: 2 o 3 formas suaves en las zonas altas/curvas.
   Nada de detalles finos.
8. #lineas: el contorno exterior, la separación entre zonas, la hebilla y las costuras
   principales. Que coincida exacto con los bordes de las zonas de #color.

ENTREGA:
- Solo el código SVG completo en un único bloque de código, sin explicación en medio.
- Antes del SVG, una línea con las zonas que usaste.
- Después, indicá en una lista corta qué partes de la bota quedaron simplificadas o
  dudosas para que yo las revise.

El archivo se va a llamar <ID-DEL-MODELO>.svg.
```

### Si el resultado no sale bien

Pedir correcciones puntuales sobre el mismo SVG, por ejemplo:

- "La zona `tapa` es más chica que en la foto: agrandala hasta el 1er ojal."
- "Hay un hueco blanco entre `talon` y `capellada`: solapalas 2 px."
- "Sacá todo `fill`/`style` de los `<path>` dentro de `#color`."
- "Suavizá las curvas de la capellada, hay quiebres." (suele pasar con el contorno)
- "Dejá `#sombras` más sutil, bajá la opacidad a 0.18."

### Alternativa más precisa (con herramientas)

Si el SVG dibujado a mano no tiene la precisión que querés:

1. Pasar el boceto del paso A por un vectorizador (Inkscape → *Trazar mapa de bits*, o
   vectorizer.ai) para obtener los contornos exactos.
2. Dárselo a Claude y pedirle: *"Reorganizá este SVG según el contrato (4 grupos, zonas con
   `data-zona`), agrupando los paths por zona y sin cambiar las formas."*

---

## Chequeo rápido antes de pasármelo

- [ ] Se ve igual a la foto (proporciones, punta, tobillo, suela).
- [ ] Hay `viewBox` y no hay `width`/`height`.
- [ ] Los 4 grupos están: `color`, `sombras`, `luces`, `lineas`.
- [ ] Cada zona es `<g data-zona="...">` y sus paths no tienen `fill`/`style`.
- [ ] No hay `<image>`, `<style>` ni texto.
- [ ] Guardado como `src/assets/personalizador/<id-del-modelo>.svg`.
