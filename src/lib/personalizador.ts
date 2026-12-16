// Personalizador de color de la ficha de producto (docs/personalizador/README.md).
// Cada modelo con arte vectorial tiene un SVG en src/assets/personalizador/<id-del-modelo>.svg
// con zonas marcadas con data-zona="...". Este archivo define los nombres de las zonas
// y la paleta. Un modelo sin SVG simplemente no muestra el personalizador.
import muestras from "./paleta-colores.json";

// Zonas soportadas. El componente solo muestra las que existan en el SVG del modelo.
// `inicial` = id de un color de la paleta (id = código en minúsculas: "n1", "b1", "p7"...).
export const ZONAS: Record<string, { label: string; inicial: string }> = {
  capellada: { label: "Capellada", inicial: "b1" },
  tapa: { label: "Tapa", inicial: "n1" },
  talon: { label: "Talón", inicial: "n1" },
  refuerzos: { label: "Refuerzos", inicial: "p7" },
  hebilla: { label: "Hebilla", inicial: "n1" },
  suela: { label: "Suela", inicial: "n1" },
};

// ── Paleta ────────────────────────────────────────────────────────────────
// Sale de src/lib/paleta-colores.json: muestras de la carta de colores del cliente, escaneadas y
// medidas con código (mediana del centro de cada muestra; docs/personalizador/prompt-colores.md).
// Son aproximaciones de escáner, no el color físico: por eso la vista dice "ilustrativa".
//
// Cosas a tener presentes (marcadas por la medición):
//  - Los espejados (p1, pel1, d1, cu1, li1, f4, rj4) tienen confianza baja: el escáner registró el
//    reflejo, no el color del material (d1 dorado y cu1 cobre salen grises). Su hex es provisorio.
//  - b1, bf5 y b4 salen los tres #ffffff (el escáner recortó los extremos): no se distinguen.
//  - La muestra sin código impreso (página 53) no se ofrece hasta que el cliente la identifique.
export type Acabado = "liso" | "metalizado" | "tornasolado" | "texturado" | "charol" | "fluor";

export interface ColorPaleta {
  id: string;
  /** Texto que ve el usuario: el código (el PDF no trae nombres de color). */
  nombre: string;
  hex: string;
  /** Segundo tono si la muestra no es plana (solo se usa para el botón, no para pintar la bota). */
  hex2: string | null;
  acabado: Acabado;
  /** Texto del badge; null si es liso. */
  badge: string | null;
  /** true si la medición tiene confianza baja (hex provisorio). */
  provisorio: boolean;
}

const BADGES: Record<Exclude<Acabado, "liso">, string> = {
  metalizado: "Metalizado",
  tornasolado: "Tornasolado",
  texturado: "Texturado",
  charol: "Charol",
  fluor: "Flúor",
};

// Acabados que el JSON no puede expresar (su enum no los trae) y que el cliente anotó en el PDF.
// Páginas 14 (N4) y 17, 18, 19, 47, 48.
const ACABADO_EXTRA: Record<string, Acabado> = {
  n4: "charol",
  am5: "fluor",
  am6: "fluor",
  na2: "fluor",
  rf2: "fluor",
  am4: "fluor",
};

function hsl(hex: string): { h: number; s: number; l: number } {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h =
    max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}

// Orden para elegir cómodo: primero los lisos, después los especiales (con badge); dentro de
// cada grupo, neutros (de claro a oscuro) y después los cromáticos por tono.
function comparar(a: ColorPaleta, b: ColorPaleta): number {
  const ga = a.badge ? 1 : 0;
  const gb = b.badge ? 1 : 0;
  if (ga !== gb) return ga - gb;
  const A = hsl(a.hex);
  const B = hsl(b.hex);
  const na = A.s < 0.15;
  const nb = B.s < 0.15;
  if (na !== nb) return na ? -1 : 1;
  if (na) return B.l - A.l;
  return A.h - B.h || B.l - A.l;
}

export const PALETA: ColorPaleta[] = muestras
  .filter((m) => m.codigo)
  .map((m): ColorPaleta => {
    const acabado = ACABADO_EXTRA[m.id] ?? (m.acabado as Acabado);
    return {
      id: m.id,
      nombre: m.codigo as string,
      hex: m.hex,
      hex2: m.hex_secundario,
      acabado,
      badge: acabado === "liso" ? null : BADGES[acabado],
      provisorio: m.confianza === "baja",
    };
  })
  .sort(comparar);
