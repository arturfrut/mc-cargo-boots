# Cambios pedidos por el cliente — dic 2026

Fuente: `Modificaciones página web OK.docx`. Lista para decidir qué se hace y qué no. Estado al 13/12/2026: ya se hicieron los ítems marcados **Hecho**, el resto sigue sin tocar.

Cómo leerlo:
- **Estado**: `Se hace` = claro y sin bloqueos · `Falta definir` = hay una duda para el cliente · `Falta recurso` = depende de un archivo/dato que no tenemos.
- Lo que está en la columna "Decisión" lo completás vos (✅ se hace / ❌ no se hace / ⏳ después).
- La columna "Dónde" son los archivos que se tocarían (ya revisados en el repo).

---

## 1. Formularios

El cliente dice que "a veces cargan y a veces no". No es un cambio pedido, es un bug a investigar.

| # | Cambio | Estado | Dónde | Decisión |
|---|---|---|---|---|
| 1.1 | Investigar por qué los formularios a veces no cargan | Falta definir (hay que reproducirlo) | `src/pages/formulario/*`, `src/lib/formulario-wizard.ts`, View Transitions | |
| 1.2 | Estándar y semi-custom: texto "Asegurate de tomar bien la medida del pie… (las medidas deben ser exactas, sin agregar ni quitar milímetros)" | **Hecho** | `estandar.astro`, `semi-custom.astro`, `InstructionBlock.astro` | |
| 1.3 | Texto "Ver fotos explicativas" después de las indicaciones de largo y ancho | **Pendiente**: no está claro cuáles son esas fotos (las de las vistas de los pies ya se usaron en 1.8) | idem | |
| 1.4 | Campo "Número de celular / WhatsApp", después de Red social | **Hecho** | `estandar.astro`, `semi-custom.astro`, `src/lib/formularios/*` | |
| 1.5 | Campo "Email", debajo del celular | **Hecho** | idem | |
| 1.6 | Estándar: sacar el modelo **V3 Plus** | **Hecho** (también se quitaron el paso de colores y la imagen) | `estandar.astro` (opción `v3`, paso `3-v3`, `V3_COLORS`) | |
| 1.7 | Estándar, modelo **F4**: agregar elección de color con 5 opciones: Azules con tapas y talones blancos · Fucsias con tapas y talones blancos · Negras con talón blanco · Negras con tapas y talones azules · Negras con tapas y talones fucsias | **Hecho** (ya estaba en el formulario) | `estandar.astro` | |
| 1.8 | Semi-custom: agregar las fotos explicativas de las vistas de los pies | **Hecho** (5 fotos de ejemplo en el paso de fotos) | `semi-custom.astro` | |
| 1.9 | Sacar los formularios de **sobrehueso calcáneo y escafoides** de toda la página (los links de "¿Tenés sobrehueso…?" en estándar y semi-custom, y las páginas) | Se hace, pero decidir si se borran o se ocultan | `src/pages/formulario/sobrehueso-*.astro`, el aviso en estándar/semi-custom, `ui.ts`, menciones en `docs/` | |
| 1.10 | "En los formularios estándar y semi-custom también cambiar las escritas por las nuevas" | **Hecho**: "las escritas" = el texto bajo el título de cada formulario. Los textos nuevos llegaron en "Escritas página web Chequeado 7.12.26.docx" (Estándar, Semi-custom, Custom) y están en `src/lib/sistemas.ts`; se usan en el intro de los dos formularios y en la página y tarjetas de cada sistema (reemplazan los "Texto provisorio") | `sistemas.ts`, `estandar.astro`, `semi-custom.astro`, `[sistema].astro` | |

## 2. Descripciones de modelos semi-custom

Se actualizan en `docs/catalog/catalogo.json` (fuente única de datos de producto) y no en los componentes.

| # | Cambio | Estado | Decisión |
|---|---|---|---|
| 2.1 | **Ultra Light semi-custom**: nuevo texto (bota ultra liviana de alta gama, estructuras de carbono, mayor estabilidad/control/empuje, única con tecnología Ultra Light, sistema semi-custom, colores personalizables) | **Hecho** | |
| 2.2 | **Classic semi-custom**: nuevo texto (gama alta, ajuste profesional, ideal para patinadores top, sistema semi-custom, colores personalizables) | **Hecho** | |

Aclaración: el texto del cliente incluye "calcificaciones". El catálogo actual dice "calcificaciones óseas". Conviene confirmar que es la palabra que quieren.

## 3. Descripciones y specs de las botas custom

Mismo lugar: `catalogo.json`. El cliente da texto y specs para tres modelos.

| # | Modelo | Qué trae | Estado | Decisión |
|---|---|---|---|---|
| 3.1 | **Classic custom** | Descripción, suela (carbono biaxial, epoxy vacuum), capellada (microfibra, TSPS, refuerzos TG2, hebilla), anclaje 195/165 mm | Se hace | |
| 3.2 | **Ultra Light custom** | Descripción, suela (+ Ultra Light technology), capellada (TG1 ultra livianos), anclaje 195/165 mm | Se hace | |
| 3.3 | **UL+ custom** | Descripción, suela, capellada, anclaje 195/165 mm | Se hace | |

Notas:
- El texto de Classic custom dice "El modelo Classic custom **correspondería** al sistema tradicional…" (condicional). Parece un borrador. ¿Se publica así o lo corrigen?
- El texto de UL+ custom y Ultra Light custom repite el mismo párrafo ("Desde hace años, nuestro sistema Ultra Light…"). Confirmar que es a propósito.
- Hay que ver si existen estos tres modelos custom en el catálogo o si hay que crearlos. Además, el catálogo marca el `anclaje_mm` del núcleo como pendiente de confirmación (ver `meta.notas_de_transcripcion`); el cliente ahora da 195/165 mm, lo que podría resolver esa duda.

## 4. Otras modificaciones

| # | Cambio | Estado | Dónde | Decisión |
|---|---|---|---|---|
| 4.1 | Poner el **logo Mc Cargo** en la barra negra (header) y ensancharla para que entre bien | **Hecho** (logo en el header y en el hero, optimizado a webp) | `Header.astro` (hoy es texto placeholder porque el manual de marca prohíbe recrear el logo) | |
| 4.2 | Hero: texto "Rendimiento · Calidad · Técnica" y "Botas de alta competición…" de gris a **blanco** (legibilidad) | Se hace **Hecho** (los dos textos en blanco) | `Hero.astro` | |
| 4.3 | Productos del home (Standard, Semi-custom, Custom): que **toda la tarjeta sea clickeable**, no solo "Ver modelos" | **Hecho** (sin commitear) | `ProductosHome.astro` | |
| 4.4 | Contacto: WhatsApp **+54 9 2236 97-3923** e Instagram **@mccargoboots** | **Hecho** (WhatsApp real; el Instagram de Contacto era el mock `marketingkai.ok` y ahora es `@mccargoboots`) | `Contacto.astro`, `constants.ts` | |
| 4.5 | Contacto: **no poner mail todavía** | **Hecho**: el mail ya no aparece en Contacto ni en el footer (se borró la constante `CONTACT_EMAIL`) | `constants.ts`, `Contacto.astro`, `Footer.astro` | |
| 4.6 | Quitar la sección **Servicio técnico** | **Hecho** | `TechnicalGallery.astro` (bloque `<h3>Servicio técnico</h3>`) | |

## 5. Recursos que faltan

| # | Recurso | Para qué | Quién lo da |
|---|---|---|---|
| 5.1 | ~~Fotos de las vistas de los pies~~ **Recibidas** (Drive) y usadas en 1.8. Para 1.3 falta saber cuáles son las fotos explicativas | 1.3 | Cliente |
| 5.2 | ~~Archivo del logo Mc Cargo~~ **Recibido** (Drive) y puesto en el hero y en el menú | 4.1 | Cliente |
| 5.3 | Fotos de F4 por cada colorway nuevo (opcional, para mostrar los colores) | 1.7 | Cliente. Hoy hay fotos rosa/blanco, azul/blanco y negro/blanco, pero faltan las negras con tapas azules/fucsias |
| 5.4 | ~~Texto nuevo de introducción de los formularios~~ **Recibido** (docx del 7.12.26) y aplicado (1.10) | 1.10 | Cliente |
| 5.5 | Reproducir la falla de carga de los formularios (navegador, dispositivo, link) | 1.1 | Cliente / vos |
| 5.6 | **Mail de destino de los formularios: recibido** (`nahuelmccargoh@gmail.com`, ya es el valor por defecto). **Falta**: cuenta de Resend con su API key y cargar `RESEND_API_KEY`, `FORM_DESTINATION_EMAIL` y `RESEND_FROM_EMAIL` en Vercel. El envío está programado (`api/enviar-formulario.ts`, ADR 0006) pero **no está activado ni probado**; en Netlify tampoco corre (es una función de Vercel) | Envío de formularios | Vos (cuenta Resend) |
| 5.7 | Dominio propio para el remitente en Resend (opcional pero recomendado; con el remitente de pruebas Resend puede no entregar a cualquier destinatario) | 5.6 | Cliente / vos |
| 5.8 | ~~Fotos de los modelos Custom~~ El cliente dijo que son las mismas que las de Semi-custom: ya se usan en las tarjetas de la página Custom | Página Custom | — |
| 5.9 | SVG vectoriales por modelo para el personalizador | 7.3 | Vos |
| 5.10 | Re-escaneo de los colores sin ajuste automático de niveles (los blancos B1/BF5/B4 salen iguales y los espejados no representan el color real) o hex a mano | 7.3 | Cliente / vos |

## 6. Dudas a resolver antes de implementar

0. 1.3: ¿"fotos explicativas" son las de cómo medir largo y ancho (que ya están en el formulario) o otras?
1. ~~¿Qué textos son "las escritas" (1.10)?~~ Aclarado: el texto bajo el título de cada formulario. Falta que el cliente pase el texto nuevo.
2. Sobrehuesos (1.9): ¿se borran las páginas o se dejan ocultas por si vuelven?
3. F4 (1.7): los colores nuevos, ¿se eligen en un paso nuevo o dentro del mismo paso del modelo?
4. Inglés: los textos nuevos están solo en español. ¿Se traducen para `/en` o por ahora queda en español? (ver `docs/specs/010-i18n-region.md`)
5. Custom (sección 3): ¿ya existen esos tres modelos en el catálogo?
6. ~~Mail de destino de los formularios~~ Confirmado: nahuelmccargoh@gmail.com.
7. Colores: el PDF trae Am6 y Cb2, y le faltan D0, Cut1, F3, V2, Rj3 y A1 respecto al formulario; cinco códigos difieren en mayúsculas (BF5, AM3, NA2, CU2, DH3). ¿Cuál vale? La muestra de la página 53 no tiene código: ¿qué es? ¿DL4 o PL8 es el "animal print metalizado"?
8. Footer: se sacó el link de Facebook y el mail (sesión anterior, no estaba en este docx): ¿confirmar?

## 7. Cosas que se sumaron después (fuera del docx)

| # | Cambio | Estado |
|---|---|---|
| 7.1 | Dejar solo el estilo **Editorial** en la ficha de producto | **Hecho** (sin commitear) |
| 7.2 | Galerías de las fichas con fotos reales del Drive (webp 1600 px, visor grande) | **Hecho** |
| 7.3 | Personalizador de color vectorial (primer elemento de la galería) | Componente **hecho**; faltan los SVG por modelo (los prepara el usuario con `docs/personalizador/prompts.md`) y la paleta real → **paleta cargada** (52 colores, con badges de acabado); los espejados tienen hex provisorio |
| 7.4 | Fotos originales del Drive fuera de git (`.gitignore`) | **Hecho** |
| 7.5 | Technical Gallery: fotos reales curadas, sin el recuadro "Video técnico"; fondo blanco quitado en las fotos de Classic Stock y UL+ | **Hecho** |
| 7.6 | Hero: logo achicado al ancho de "Rendimiento · Calidad · Técnica" | **Hecho** |
| 7.7 | Tarjetas de modelo en las páginas de sistema con la foto lateral sobre fondo blanco | **Hecho** (Custom sigue con "Foto pendiente") |
| 7.8 | Envío de formularios por mail (Resend) | Programado con el mail confirmado; **pendiente de activar** (falta la cuenta/API key de Resend, 5.6) |
| 7.9 | Vista previa para el cliente en Netlify (`admirable-taffy-f863b1.netlify.app`), publicada a mano con `netlify deploy` | **Hecha** con la versión del commit `624bae7`; hay que volver a publicar para ver los cambios posteriores |

## 8. Lo que no entiendo del documento del cliente

Cito la oración tal cual está en el docx, qué dudo y qué hice mientras tanto (si hice algo).

### Formularios

1. > "Formularios: (a veces cargan y a veces no)"

   No sé de qué falla habla: ¿no abre la página?, ¿se queda cargando?, ¿no se envía?, ¿en qué formulario, navegador o dispositivo? Sin eso no puedo reproducirla. *No hice nada.*

2. > "Ver fotos explicativas. (colocar luego de las indicaciones de medidas del largo y ancho)"

   No sé a qué fotos se refiere. Los bloques de largo y ancho **ya tienen** sus fotos de cómo medir, y las fotos de las vistas de los pies se piden aparte, en el formulario semi-custom. ¿Es un enlace/botón a otras fotos? ¿Un texto que remite a las que ya están? *Quedó pendiente.*

3. > "Asegúrate de tomar bien la medida del pie de esta manera (Importante: las medidas deben ser exactas, sin agregar ni quitar milímetros)"

   "De esta manera" parece remitir a las instrucciones de arriba, pero no sé en qué lugar va el texto. Lo puse como un bloque suelto entre el ancho y el instrumento de medición. ¿Está bien ahí?

4. > "En el formulario estándar hay que sacar el modelo V3 Plus, y en el modelo F4 agregar la elección de colores"

   El formulario **ya tenía** la elección de colores de F4, con esas 5 opciones. Además, ese paso muestra una imagen que dice "las 3 combinaciones de color disponibles", y ahora son 5. ¿Había que agregar algo que ya está, o hay que reemplazar esa imagen? *Saqué V3 Plus y no toqué lo de F4.*

5. > "En los formularios estándar y semi-custom también cambiar las escritas por las nuevas"

   **Aclarado por vos:** "las escritas" es el texto que está debajo del título de "Formulario de botas estándar" y de "Formulario botas semi-custom". Lo que sigue sin estar es **el texto nuevo**: el docx no lo trae (la captura es el cartel del sobrehueso). *No hice nada hasta tener el texto.*

6. > "Sacar formularios de los sobrehuesos escafoides y calcáneo de toda la página"

   ¿Quieren que se borren **las páginas de los formularios** o solo el cartel con los links en estándar y semi-custom? "De toda la página" puede ser "de todo el sitio" o "de esta pantalla". *Pendiente de tu decisión.*

### Productos y custom

7. > "En los productos que se pueda clickear en cualquier parte de los rectángulos de las botas estándar, semi-custom y custom"

   La captura muestra las 3 tarjetas del home (Standard, Semi-custom, Custom). ¿Es solo eso, o también las tarjetas de modelos dentro de cada sistema (Ultra Light, Classic, F4…)? *Solo hice las del home.*

8. > "Descripciones y especificaciones técnicas de las botas custom"

   El catálogo **no tiene modelos custom**, y la sección "Botas Custom" hoy solo lista modelos pendientes. ¿Quieren fichas de producto nuevas para Classic custom, Ultra Light custom y UL+ custom? ¿Con fotos propias? (en el Drive las fotos son de "semi-custom y custom", juntas). *Pendiente.*

9. > "El modelo Classic custom correspondería al sistema tradicional de botas que se encuentra en el patinaje de velocidad, sumando nuestra calidad y experiencia en botas a molde."

   "Correspondería" suena a borrador. ¿Se publica así o la redacción final es "corresponde"?

10. > "Desde hace años, nuestro sistema Ultra Light está a la vanguardia marcando tendencia en el mercado del patinaje. Por esta razón es elegido por gran cantidad de estrellas patinaje a nivel mundial."

    Está repetida palabra por palabra en Ultra Light custom y UL+ custom. ¿Es a propósito? Además "estrellas patinaje" parece "estrellas del patinaje".

11. > "Anclaje: 195mm / 165mm" (en los tres custom)

    En el resto del catálogo el anclaje va por talle (165 hasta cierto talle, 195 desde otro). Acá no hay talles. ¿El cliente puede elegir cualquiera de los dos en los custom?

### Diseño y contacto

12. > "Poner Logo Mc Cargo!! Y ensanchar la barra negra para que entre bien"

    Falta el archivo del logo. Y no sé qué tan ancha tiene que quedar la barra, o si el logo va solo o con la palabra "BOOTS". *No hice nada.*

13. > "Contacto: WhatsApp: +54 9 2236 97-3923 · Instagram: @mccargoboots · No poner mail aún"

    Entiendo los datos, pero no sé si el "no poner mail aún" incluye el footer ni si hay que mantener el link de Facebook. **Ojo:** en una pasada anterior (antes de este documento) el footer perdió el link de Facebook y el mail. No me quedó claro si eso lo pidieron ellos. Conviene confirmarlo.

### Descripciones semi-custom

14. > "Posibilidad de personalización de colores" (al final de las descripciones de Ultra Light y Classic semi-custom)

    Lo puse como un destacado aparte, que ya existía. ¿O va dentro del párrafo? Y el texto del cliente viene en varias líneas; yo lo dejé como un solo párrafo. ¿Quieren los saltos de línea?

---

## 5. Últimos detalles (18/12/2026) — "Últimos detalles página web.docx"

- Logo original (de `technical gallery/logo.png`) en el header; el hero vuelve al texto "MC CARGO BOOTS" (portada intacta).
- Fichas de Classic / Ultra Light / UL+ **custom** en `catalogo.json` (`tipo_ajuste: "custom"`, `fotos_de` reutiliza fotos del semi-custom).
- Formularios: wizard se inicializa también en `astro:page-load` (antes no cargaba sin refrescar al navegar con View Transitions); el botón "Enviar" ya no aparece antes de elegir modelo (F4 → colores).
- Estándar y semi-custom ya no enlazan a los formularios de sobrehueso; las páginas siguen existiendo por link directo (`noindex`).
- "Completar formulario de medidas" → "Completar formulario".
- Technical Gallery: 7 fotos del cliente + 3 reels de Instagram embebidos.
- Envío de mails: el sitio está en Netlify, así que se agregó `netlify/functions/enviar-formulario.mts` (reusa `api/enviar-formulario.ts`) y `netlify.toml`. Requiere `RESEND_API_KEY` en Netlify.
