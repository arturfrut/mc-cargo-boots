# Prompt: PDF de colores escaneados → paleta para el personalizador

Para pasar por Claude Desktop (con el PDF adjunto). Devuelve un `paleta-colores.json` que reemplaza
la paleta placeholder de `src/lib/personalizador.ts`.

Antes de pegarlo:
- Adjuntá el PDF de colores.
- Si ya sabés cuáles son metalizados / tornasolados / texturados, completá el bloque
  `ESPECIALES` (si no, dejalo vacío y los marcás después).
- Conviene tener la sesión con ejecución de código activada (análisis de archivos): así Claude
  mide los píxeles en vez de "estimar a ojo".

---

## Prompt

```
Te adjunto un PDF con las muestras de color de MC Cargo Boots (botas de patín carrera),
escaneadas. Necesito que lo conviertas en una paleta digital para el personalizador de colores
de la web. Cada muestra tiene un código (ej. N1, B1, F4, Bf5, CuH3).

OBJETIVO
Un archivo `paleta-colores.json` con una entrada por muestra, más una hoja de verificación visual.

CÓMO EXTRAER EL COLOR (importante)
1. Usá código para esto, no tu percepción. Renderizá cada página del PDF a imagen (≥200 dpi),
   ubicá cada muestra y calculá el color con la MEDIANA de los píxeles de una zona central
   (aprox. 50-60 % de la muestra), evitando bordes, sombras, texto/etiquetas y reflejos.
   Si no podés ejecutar código, decímelo y no inventes valores: en ese caso devolvé solo los
   códigos y nombres que leas, con "hex": null.
2. Las muestras son lisas, salvo algunas con acabado especial (texturado, metalizado,
   tornasolado). Para las lisas, un solo hex basta. Para una muestra que NO se vea plana
   (brillos, degradado, grano, cambio de tono), no la promedies a ciegas: poné en "hex" el
   color base dominante, en "hex_secundario" el segundo color más representativo, y
   "sospecha_acabado" con lo que parece (ej. "posible tornasolado: pasa de verde a violeta").
3. No "corrijas" el color por tu cuenta (ni lo saturés, ni lo aclarés para que se vea lindo).
   Si todo el escaneo tiene un viraje evidente (por ejemplo, el blanco del papel sale
   amarillento o gris), avisame en el reporte, indicando cuánto y en qué muestra lo notás, pero
   dejá los valores medidos tal cual. Yo decido si se corrigen.

CÓDIGOS
- Respetá el código EXACTAMENTE como está impreso (mayúsculas/minúsculas importan: "Bf5",
  "CuH3", "Pel1", "PL8").
- Esta es la lista de códigos que usa hoy el formulario de la web. Cruzala con el PDF y decime
  (a) cuáles están en el PDF y no en esta lista, (b) cuáles están en esta lista y no aparecen en
  el PDF, (c) códigos que no se leen bien o son ambiguos:
  N1 N4 N5 N6 B1 B3 B4 Bf5 P1 P7 PL8 Pel1 D0 D1 Dh3 DL4 Cu1 Cu2 CuH3 Cut1 F1 F3 F4 Fm6 RS1 RF2
  RS3 V2 V3 V4 Rj0 Rj2 Rj3 Rj4 Bd1 A1 A3 A4 A5 A6 A8 A9 Na1 Na2 Na3 Am2 Am3 Am4 Am5 C1 Co3 Vi1
  Vi2 Vi3 CH7 Li1
- Si el PDF trae nombre de color (ej. "Negro", "Fucsia metalizado"), copialo tal cual. Si no
  trae, "nombre": null. No inventes nombres.

ESPECIALES (los completo yo; si está vacío, no asumas nada):
- metalizado: [7 tipo espejo, 8 es un color bronce cercano al gris oscuro en el escaneo salio muy distinto, 9 es un dorado suave, 10 cobre, 11,12, 13, (de esta lista, todo lo que hay para atras son tipo espejados), 24 25 26 tienen textura cuero pero metalizado, textura animal print pero metalizado ]
- tornasolado: [ ]
- texturado: [3,4,]
- otros / notas: [5 y 6 tienen textura metalizada cuadrille,14 plastico brillante tipo charol, 17 18 19 47 48 son fluorescentes,   ]

FORMATO DE SALIDA: `paleta-colores.json`, un array ordenado como aparecen en el PDF:
[
  {
    "id": "n1",                  // código en minúsculas, solo [a-z0-9]
    "codigo": "N1",              // exacto como en el PDF
    "nombre": "Negro",           // o null
    "hex": "#161616",            // color medido, minúsculas, 7 caracteres
    "hex_secundario": null,      // solo si la muestra no es plana
    "acabado": "liso",           // "liso" | "metalizado" | "tornasolado" | "texturado"
    "sospecha_acabado": null,    // texto libre si NO te parece plana, si no null
    "pagina": 1,                 // página del PDF de donde salió
    "confianza": "alta"          // "alta" | "media" | "baja" (escaneo borroso, manchado, etc.)
  }
]
Reglas: "acabado" es "liso" salvo que figure en ESPECIALES (si sospechás otro acabado, dejalo
en "liso" y completá "sospecha_acabado": la decisión es mía). JSON válido, sin comentarios.

ENTREGABLES
1. `paleta-colores.json`.
2. `verificacion.png`: una grilla con cada muestra como un cuadrado del hex medido, con el código
   y el hex debajo, para que yo lo compare a ojo contra el PDF original. Las muestras con
   "sospecha_acabado" o confianza "media/baja" marcadas con un borde de color.
3. Un reporte corto (en el chat, no en el archivo) con: cantidad de muestras, diferencias de
   códigos contra la lista de arriba, muestras con sospecha de acabado, muestras de confianza
   baja y el viraje general del escaneo si lo hay.
```

---

## Qué hago yo con el resultado

- Reemplazo `PALETA` en `src/lib/personalizador.ts` por el JSON (mismo formato + `codigo`, `acabado`,
  `hex_secundario`) y los colores iniciales de cada zona pasan de "blanco/negro/gris" a códigos
  reales (B1, N1…).
- Los `acabado` distintos de `liso` muestran un badge en el botón del color (ej. "Metalizado",
  "Tornasolado") y, si hay `hex_secundario`, el botón usa un degradado suave para sugerirlo.
- Los lisos usan el hex medido tal cual.

## Límites a tener presentes

- Un hex sale de un escaneo: depende del escáner, del papel y de la calibración. Sirve para
  *aproximar* el color en pantalla, no para garantizar fidelidad. Conviene que el cliente valide la
  grilla `verificacion.png` contra las muestras físicas.
- Un metalizado o un tornasolado no se puede representar con un solo color plano; por eso el badge,
  y no confiar solo en el hex.
