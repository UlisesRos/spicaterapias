"use client";

interface SpicaLogoProps {
  /** Clase CSS para controlar tamaño y color via text-[color] */
  className?: string;
  /** Si true, muestra solo el ícono de la libélula (sin texto "spica") */
  iconOnly?: boolean;
}

/**
 * SpicaLogo — logo vectorial de Spica Terapias.
 *
 * Usa `fill="currentColor"` en todas sus formas, por lo que hereda el
 * color del texto CSS. Cambiar `text-spica-red`, `text-white`, etc.
 * hace que el logo se adapte a cualquier fondo.
 *
 * Estructura: 4 pares de alas (8 alas total) como hojas/mandorlas bezier
 * abiertas en abanico desde el centro del cuerpo. Cuerpo con 4 círculos
 * descendentes. Texto serif "spica" abajo.
 *
 * viewBox: 280×240 completo / 280×130 iconOnly
 * Centro del cuerpo en (140, 80).
 */
export default function SpicaLogo({
  className = "",
  iconOnly = false,
}: SpicaLogoProps) {
  const viewBox = iconOnly ? "0 0 280 130" : "0 0 280 240";

  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Spica Terapias"
      role="img"
    >
      {/*
        ── ALAS IZQUIERDA ──────────────────────────────────────────
        Cada ala es una mandorla (vesica piscis) dibujada con dos
        arcos bezier cúbicos. Los puntos de control dan la curvatura
        asimétrica de una hoja real: un lado más convexo, el otro
        más plano. Las alas van de la raíz (cerca del cuerpo) a la
        punta, en orden de arriba-exterior a abajo-exterior.
      */}

      {/* Ala superior externa izq — grande, va hacia las 10-11 */}
      <path d="
        M 137 78
        C 125 65, 80 35, 30 18
        C 60 30, 110 58, 137 78
        Z
      " />

      {/* Ala superior interna izq — grande, va hacia las 11-12 */}
      <path d="
        M 138 74
        C 128 55, 95 18, 65 10
        C 88 22, 120 52, 138 74
        Z
      " />

      {/* Ala media izq — horizontal, va hacia las 9 */}
      <path d="
        M 136 80
        C 120 72, 70 68, 15 75
        C 65 70, 118 76, 136 80
        Z
      " />

      {/* Ala inferior izq — va hacia las 7-8 */}
      <path d="
        M 137 85
        C 122 90, 85 108, 55 122
        C 78 106, 118 90, 137 85
        Z
      " />

      {/*
        ── ALAS DERECHA (espejo en x=140) ──────────────────────────
      */}

      {/* Ala superior externa der */}
      <path d="
        M 143 78
        C 155 65, 200 35, 250 18
        C 220 30, 170 58, 143 78
        Z
      " />

      {/* Ala superior interna der */}
      <path d="
        M 142 74
        C 152 55, 185 18, 215 10
        C 192 22, 160 52, 142 74
        Z
      " />

      {/* Ala media der — horizontal */}
      <path d="
        M 144 80
        C 160 72, 210 68, 265 75
        C 215 70, 162 76, 144 80
        Z
      " />

      {/* Ala inferior der */}
      <path d="
        M 143 85
        C 158 90, 195 108, 225 122
        C 202 106, 162 90, 143 85
        Z
      " />

      {/*
        ── CUERPO CENTRAL ──────────────────────────────────────────
        4 círculos descendentes que simulan los segmentos del abdomen
        de una libélula. El más grande arriba (cabeza/tórax), los
        siguientes decrecen suavemente.
      */}
      <circle cx={140} cy={80} r={4.5} />
      <circle cx={140} cy={91} r={4} />
      <circle cx={140} cy={101} r={3.5} />
      <circle cx={140} cy={110} r={3} />

      {/*
        ── TEXTO "spica" ────────────────────────────────────────────
        Solo se muestra cuando iconOnly=false.
        Fuente serif display, tamaño grande, anclaje central.
      */}
      {!iconOnly && (
        <text
          x={140}
          y={230}
          textAnchor="middle"
          fontFamily="'DM Serif Display', Georgia, serif"
          fontSize={70}
          fontWeight={400}
          letterSpacing={-1}
          fill="currentColor"
        >
          spica
        </text>
      )}
    </svg>
  );
}
