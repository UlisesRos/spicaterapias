/**
 * Remitentes de todos los mails del sitio. Salen del dominio verificado en
 * Resend (spicaterapias.com.ar); las variables de entorno permiten cambiarlos
 * sin tocar código.
 */
export const EMAIL_DOMAIN = "spicaterapias.com.ar";

/** Avisos internos (formulario de contacto → Gmail de Spica). */
export const FROM_SITIO = process.env.RESEND_FROM ?? `Spica Terapias <hola@${EMAIL_DOMAIN}>`;

/** Mails a alumnos del aula (invitaciones, recuperación de contraseña). */
export const FROM_AULA = process.env.RESEND_FROM_SILVANA ?? `Silvana — Spica Terapias <aula@${EMAIL_DOMAIN}>`;
