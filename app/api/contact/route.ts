import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { FROM_SITIO } from "@/lib/email"
import { z } from "zod"

const contactSchema = z.object({
  nombre: z.string().trim().min(2, "El nombre es requerido").max(120),
  email: z.string().email("El email no es válido").max(200),
  telefono: z.string().max(40).optional(),
  tema: z.string().min(1, "Seleccioná un tema").max(80),
  mensaje: z.string().min(5, "El mensaje es muy corto").max(5000),
  aceptaWhatsapp: z.boolean().optional(),
})

type ContactData = z.infer<typeof contactSchema>

const TEMAS_LABELS: Record<string, string> = {
  "constelaciones-individuales": "Constelaciones Familiares Individuales",
  "constelaciones-grupales": "Constelaciones Familiares Grupales",
  biodecodificacion: "Biodecodificación",
  "carta-natal": "Carta Natal y Revolución Solar",
  tarot: "Tarot",
  reiki: "Reiki",
  "barras-de-access": "Barras de Access",
  "formacion-astrologia": "Formación en Astrología (Niveles 1, 2 y 3)",
  "formacion-biodecodificacion": "Formación en Biodecodificación Integral",
  "formacion-constelaciones": "Formación en Constelaciones Familiares",
  "todavia-no-lo-se": "Todavía no lo sé",
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

function buildAdminEmail(d: ContactData): string {
  const temaLabel = esc(TEMAS_LABELS[d.tema] ?? d.tema)
  const telefono = esc(d.telefono?.trim() || "No indicó")
  const email = esc(d.email)
  const whatsappLine = d.aceptaWhatsapp
    ? `<p style="margin:16px 0 0;padding:12px 16px;background:#f0faf4;border-radius:8px;font-size:13px;color:#2a6b3e;">
        ✓ La persona aceptó ser contactada por WhatsApp.
       </p>`
    : ""

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>Nueva consulta — Spica Terapias</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;background:#faf7f2;margin:0;padding:24px 16px">
  <div style="max-width:520px;margin:0 auto">
    <div style="background:#2a211a;padding:24px 28px;border-radius:12px 12px 0 0">
      <p style="color:rgba(250,247,242,0.45);font-size:10px;letter-spacing:0.12em;text-transform:uppercase;margin:0 0 8px">Spica Terapias · Rosario</p>
      <h1 style="color:#faf7f2;font-size:22px;margin:0;font-weight:400;line-height:1.2">Nueva consulta desde la web</h1>
    </div>

    <div style="background:#ffffff;padding:0 28px 28px;border:1px solid #e8ddd0;border-top:none;border-radius:0 0 12px 12px">
      ${row("Nombre", esc(d.nombre))}
      ${row("Email", `<a href="mailto:${encodeURIComponent(d.email)}" style="color:#e3392a;text-decoration:none">${email}</a>`)}
      ${row("Teléfono / WhatsApp", telefono)}
      ${row("Consulta sobre", temaLabel)}
      ${row("Mensaje", esc(d.mensaje), true)}
    </div>

    ${whatsappLine}

    <p style="text-align:center;font-size:11px;color:#9c8878;margin-top:20px;letter-spacing:0.04em">
      spicaterapias.com.ar
    </p>
  </div>
</body>
</html>`
}

function row(label: string, value: string, multiline = false): string {
  return `
    <div style="padding:14px 0;border-bottom:1px solid #e8ddd0">
      <p style="font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:#9c8878;margin:0 0 5px">${label}</p>
      <p style="font-size:15px;color:#1c1410;margin:0;line-height:${multiline ? "1.6" : "1.3"};white-space:${multiline ? "pre-wrap" : "normal"}">${value}</p>
    </div>`
}

function buildUserEmail(d: ContactData): string {
  const nombre = d.nombre.trim().split(" ")[0]
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>Recibimos tu consulta</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;background:#faf7f2;margin:0;padding:24px 16px">
  <div style="max-width:480px;margin:0 auto">
    <div style="background:#2a211a;padding:24px 28px;border-radius:12px 12px 0 0">
      <p style="color:rgba(250,247,242,0.45);font-size:10px;letter-spacing:0.12em;text-transform:uppercase;margin:0 0 8px">Spica Terapias</p>
      <h1 style="color:#faf7f2;font-size:20px;margin:0;font-weight:400;line-height:1.25">Tu consulta llegó bien, ${nombre}.</h1>
    </div>

    <div style="background:#ffffff;padding:28px;border:1px solid #e8ddd0;border-top:none;border-radius:0 0 12px 12px;line-height:1.7;font-size:15px;color:#5a4a3a">
      <p style="margin:0 0 16px">Hola ${nombre},</p>
      <p style="margin:0 0 16px">Tu mensaje llegó y lo leí con atención. Te escribo dentro del día, generalmente antes.</p>
      <p style="margin:0 0 16px">Si preferís coordinar más rápido, podés escribirme directamente por WhatsApp:</p>
      <p style="margin:0 0 24px">
        <a href="https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20por%20mi%20consulta%20desde%20la%20web."
           style="display:inline-block;background:#e3392a;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-size:14px;font-weight:500">
          Escribirme por WhatsApp
        </a>
      </p>
      <p style="margin:0;color:#9c8878;font-size:14px">Con cariño,<br><strong style="color:#1c1410">Silvana</strong><br>Spica Terapias · Rosario, Argentina</p>
    </div>

    <p style="text-align:center;font-size:11px;color:#9c8878;margin-top:20px;letter-spacing:0.04em">
      spicaterapias.com.ar
    </p>
  </div>
</body>
</html>`
}


export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = contactSchema.parse(body)

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: FROM_SITIO,
      to: "spica.terapiascomplementarias@gmail.com",
      replyTo: data.email,
      subject: `Nueva consulta desde Spica Terapias — ${data.nombre.replace(/[\r\n]+/g, " ")}`,
      html: buildAdminEmail(data),
    })
    if (error) throw new Error(`Resend: ${error.message}`)

    return NextResponse.json({ ok: true })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Datos inválidos", issues: err.issues }, { status: 400 })
    }
    console.error("[contact API]", err)
    return NextResponse.json({ error: "Error al enviar el mensaje. Intentá de nuevo." }, { status: 500 })
  }
}
