// Netlify Function — misma lógica que api/enviar-formulario.ts (que era para Vercel, pero el sitio
// está en Netlify). Se reexporta el handler para no duplicar código: ambos usan la API estándar
// Request → Response. Queda servida en /api/enviar-formulario (la URL que llama el formulario).
//
// Variables de entorno (Netlify → Site configuration → Environment variables):
//   RESEND_API_KEY        (obligatoria)
//   FORM_DESTINATION_EMAIL (opcional, por defecto nahuelmccargoh@gmail.com)
//   RESEND_FROM_EMAIL      (opcional, por defecto onboarding@resend.dev)
import handler from "../../api/enviar-formulario.ts";

export default handler;

export const config = { path: "/api/enviar-formulario" };
