// docs/specs/005-productos-listado.md — los productos se eligen primero por
// SISTEMA (Standard / Semi-custom / Custom) y después por modelo.
// Los textos de cada sistema son los del cliente ("Escritas página web Chequeado 7.12.26.docx"),
// tal cual los mandó. `descripcion` (el primer párrafo) es el resumen de las tarjetas.
import catalogo from "../../docs/catalog/catalogo.json";

export type SistemaId = "standard" | "semi-custom" | "custom";

export interface Sistema {
  id: SistemaId;
  nombre: string;
  /** Texto completo del sistema, un string por párrafo (página del sistema y formulario). */
  parrafos: string[];
  /** Primer párrafo (se calcula): resumen para las tarjetas del home y del listado. */
  descripcion: string;
  // tipo_ajuste de catalogo.json que pertenece a este sistema (null = todavía
  // no hay modelos en el catálogo, se listan los de `modelosPendientes`).
  tipoAjuste: string | null;
  tiempoEntrega: string;
  formularioHref: string;
  // Modelos del sistema que aún no existen en catalogo.json (sin ficha). `fotoDe` = id del modelo
  // cuyas fotos se usan (las del custom son las mismas que las del semi-custom).
  modelosPendientes: { nombre: string; fotoDe: string }[];
}

const DATOS: Omit<Sistema, "descripcion">[] = [
  {
    id: "standard",
    nombre: "Botas Standard",
    parrafos: [
      "Todos nuestros modelos de botas de serie cumplen con las características técnicas necesarias para desarrollarse perfectamente en el patinaje de velocidad. Desde el modelo más básico buscamos un ajuste ideal, y trabajamos con materiales nobles y de alta calidad. Totalmente fabricado en Argentina.",
    ],
    tipoAjuste: "stock",
    tiempoEntrega: "Aproximadamente entre 2 y 3 semanas.",
    formularioHref: "/formulario/estandar",
    modelosPendientes: [],
  },
  {
    id: "semi-custom",
    nombre: "Botas Semi-custom",
    parrafos: [
      "En nuestro sistema Semi-custom podés personalizar tus botas estética y técnicamente en el ajuste.",
      "A través de un formulario específico además de elegir colores, detallas informaciones de tus pies (medidas, ubicación de sobrehuesos, fotos estratégicas, etc.) con el cual realizamos un análisis personalizado de las características anatómicas de tus pies, para luego elegir la horma ideal y adaptarla a tus necesidades, buscando el mejor ajuste.",
    ],
    tipoAjuste: "semi-custom",
    tiempoEntrega: "Aproximadamente entre 4 y 6 semanas.",
    formularioHref: "/formulario/semi-custom",
    modelosPendientes: [],
  },
  {
    id: "custom",
    nombre: "Botas Custom",
    parrafos: [
      "Nuestras botas a molde se destacan por ser elegidas desde hace más de 20 años por las máximas estrellas del patinaje mundial…",
      "Somos una empresa familiar que nos dedicamos pura y exclusivamente a la fabricación de botas para el patinaje de velocidad. Cada trabajo relacionado a tu bota a molde está realizada por personal capacitado sin delegar tareas a terceros.",
      "Sergio, el creador de McCargo boots, se encarga de convertir el molde de tu pie en una bota enteramente para ti, utilizando toda su experiencia como ex patinador y fabricante de botas custom.",
    ],
    tipoAjuste: null,
    tiempoEntrega:
      "Depende de la cantidad de órdenes abiertas en el momento de la venta. Consultanos sin ningún compromiso.",
    formularioHref: "/formulario/a-medida",
    modelosPendientes: [
      { nombre: "Classic Custom", fotoDe: "classic-semicustom" },
      { nombre: "Ultra Light Custom", fotoDe: "ultra-light-semicustom" },
      { nombre: "Ultra Light+ Custom", fotoDe: "ultra-light-plus" },
    ],
  },
];

export const SISTEMAS: Sistema[] = DATOS.map((d) => ({ ...d, descripcion: d.parrafos[0] }));

export function sistemaPorId(id: string): Sistema | undefined {
  return SISTEMAS.find((s) => s.id === id);
}

export function sistemaDeModelo(tipoAjuste: string): Sistema | undefined {
  return SISTEMAS.find((s) => s.tipoAjuste === tipoAjuste);
}

export function modelosDeSistema(sistema: Sistema) {
  if (!sistema.tipoAjuste) return [];
  return catalogo.modelos.filter((m) => m.tipo_ajuste === sistema.tipoAjuste);
}
