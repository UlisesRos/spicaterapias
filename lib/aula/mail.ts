import { Resend } from "resend";

const FROM = process.env.RESEND_FROM_SILVANA ?? process.env.RESEND_FROM ?? "Spica Terapias <onboarding@resend.dev>";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function layout(titulo: string, cuerpo: string, cta: { label: string; url: string }, pie: string) {
  return `<!doctype html>
<html lang="es"><body style="margin:0;background:#faf7f2;font-family:Georgia,serif;color:#341C09">
  <div style="max-width:520px;margin:0 auto;padding:40px 24px">
    <p style="font-family:Arial,sans-serif;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#9c8878;margin:0 0 24px">Spica Terapias · Aula</p>
    <h1 style="font-size:28px;font-weight:600;line-height:1.2;margin:0 0 16px">${titulo}</h1>
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#5a4a3a">${cuerpo}</div>
    <p style="margin:32px 0">
      <a href="${cta.url}" style="display:inline-block;background:#e3392a;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:15px;padding:14px 26px;border-radius:10px">${cta.label}</a>
    </p>
    <p style="font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#9c8878">${pie}<br>Si el botón no funciona, copiá este enlace: <br><span style="word-break:break-all">${cta.url}</span></p>
  </div>
</body></html>`;
}

/** Envía un email si Resend está configurado. Devuelve true si se envió. */
async function send(to: string, subject: string, html: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({ from: FROM, to, subject, html });
    return !error;
  } catch {
    return false;
  }
}

export function sendInvitacion(opts: { to: string; nombre: string; curso: string | null; url: string }) {
  const nombre = escapeHtml(opts.nombre.split(" ")[0] || "");
  const curso = opts.curso ? ` de <strong>${escapeHtml(opts.curso)}</strong>` : "";
  return send(
    opts.to,
    opts.curso ? `Tu acceso al curso de ${opts.curso}` : "Tu acceso al aula de Spica",
    layout(
      `Hola ${nombre}, ya tenés tu lugar.`,
      `<p>Te habilité el acceso al aula virtual${curso}. Ahí vas a encontrar cada clase grabada y su material de lectura.</p><p>Creá tu contraseña desde el botón de abajo. Es personal: el aula permite una sola sesión abierta a la vez.</p>`,
      { label: "Crear mi contraseña", url: opts.url },
      "Este enlace es personal y vence en 14 días."
    )
  );
}

export function sendRecuperacion(opts: { to: string; nombre: string; url: string }) {
  const nombre = escapeHtml(opts.nombre.split(" ")[0] || "");
  return send(
    opts.to,
    "Restablecer tu contraseña del aula",
    layout(
      `Hola ${nombre}.`,
      `<p>Recibimos un pedido para restablecer la contraseña de tu cuenta del aula. Si no fuiste vos, podés ignorar este mensaje.</p>`,
      { label: "Elegir una contraseña nueva", url: opts.url },
      "Este enlace vence en 2 horas y se puede usar una sola vez."
    )
  );
}
