// Componente de servidor — sin hooks, animación CSS pura

// ── Estilos de variante ───────────────────────────────────────────────────────
const V = {
  dark:     { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  darkpill: { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  red:      { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  redpill:  { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  warm:     { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  sage:     { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  outline:  { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
  cream:    { bg: "#e3392a", fg: "#ffffff", bd: "none",                     r: 10 },
} as const;

type Variant = keyof typeof V;

interface Tag { label: string; v: Variant }

// ── 6 certificaciones — mismos tags en las 3 filas ───────────────────────────
const CERTS: Tag[] = [
  { label: "Astróloga y Profesora de Astrología. 2006.",    v: "dark"     },
  { label: "Profesora de Filosofía. 2012.",                 v: "redpill"  },
  { label: "Licenciada en Filosofía. USAL. 2015.",          v: "darkpill" },
  { label: "Maestra de Reiki Usui. 2016.",                  v: "sage"     },
  { label: "Terapeuta en Biodecodificación Rizoma. 2018.",  v: "red"      },
  { label: "Psicóloga, UNR.",                               v: "warm"     },
  { label: "Consteladora, UAI.",                            v: "outline"  },
];

// 4 copias para loop sin corte en cualquier ancho de pantalla
const TRACK = [...CERTS, ...CERTS, ...CERTS, ...CERTS];

// ── Pill ──────────────────────────────────────────────────────────────────────
function Pill({ label, v }: Tag) {
  const s = V[v];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        padding: "11px 24px",
        background: s.bg,
        color: s.fg,
        border: s.bd,
        borderRadius: s.r,
        fontSize: 13,
        fontFamily:
          "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        whiteSpace: "nowrap",
        lineHeight: 1,
      }}
    >
      {label}
    </span>
  );
}

// ── Fila marquee ──────────────────────────────────────────────────────────────
function MarqueeRow({
  direction,
  duration,
}: {
  direction: "left" | "right";
  duration: number;
}) {
  const anim =
    direction === "left" ? "marquee-left" : "marquee-right";
  return (
    <div style={{ overflow: "hidden", display: "flex", width: "100%" }}>
      <div
        style={{
          display: "flex",
          gap: 10,
          animation: `${anim} ${duration}s linear infinite`,
          willChange: "transform",
        }}
      >
        {TRACK.map((tag, i) => (
          <Pill key={i} {...tag} />
        ))}
      </div>
    </div>
  );
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function CertificacionesCarrusel() {
  return (
    <section
      className="bg-spica-bg-base overflow-hidden"
      style={{ paddingTop: "5rem", paddingBottom: "5rem" }}
      aria-label="Formación y capacitaciones de Silvana Fernández"
    >
      {/* Encabezado */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "2.75rem",
          padding: "0 1.5rem",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 700,
            color: "#341C09",
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
          }}
        >
          Formaciones & Capacitaciones.
        </h2>
      </div>

      {/* 3 filas alternadas */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <MarqueeRow direction="left"  duration={65} />
        <MarqueeRow direction="right" duration={85} />
        <MarqueeRow direction="left"  duration={52} />
      </div>
    </section>
  );
}
