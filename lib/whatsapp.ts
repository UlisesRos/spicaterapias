const WA_NUMBER = "5493416870630"
const WA_BASE = `https://wa.me/${WA_NUMBER}`

export const WA_GENERIC_URL = `${WA_BASE}?text=${encodeURIComponent(
  "Hola Silvana, te escribo desde la web de Spica Terapias y quisiera recibir más información."
)}`

export const getWaUrl = (nombre: string) =>
  `${WA_BASE}?text=${encodeURIComponent(
    `Hola Silvana, me interesa ${nombre} y quisiera recibir más información.`
  )}`
