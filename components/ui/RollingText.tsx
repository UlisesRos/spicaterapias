"use client";

interface RollingTextProps {
  /** Texto a mostrar con efecto flip letra a letra en hover del grupo padre */
  text: string;
  /** Delay de transición por carácter en ms. Default: 22 */
  delayMs?: number;
}

/**
 * RollingText — efecto de flip (roll) letra a letra en hover.
 *
 * Requiere que el elemento padre (o un ancestro) tenga la clase `group`
 * de Tailwind para que los `group-hover:` de cada letra respondan.
 *
 * Cada carácter tiene dos copias apiladas dentro de un contenedor
 * `overflow-hidden`. En hover la copia superior sube y la inferior
 * entra desde abajo, con delay escalonado izquierda → derecha.
 *
 * @example
 * <button className="group ...">
 *   <RollingText text="Reservar sesión" />
 * </button>
 *
 * @example con delay personalizado (más lento)
 * <a className="group ...">
 *   <RollingText text="Ver más" delayMs={35} />
 * </a>
 */
export function RollingText({ text, delayMs = 22 }: RollingTextProps) {
  return (
    <span aria-label={text} className="inline-flex">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="relative overflow-hidden inline-block leading-[1.2]"
        >
          {/* Copia superior — visible en reposo, sube y sale en hover */}
          <span
            className="block group-hover:-translate-y-full transition-transform duration-300 ease-in-out"
            style={{ transitionDelay: `${i * delayMs}ms` }}
            aria-hidden="true"
          >
            {char === " " ? " " : char}
          </span>

          {/* Copia inferior — oculta en reposo, entra desde abajo en hover */}
          <span
            className="absolute top-0 left-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"
            style={{ transitionDelay: `${i * delayMs}ms` }}
            aria-hidden="true"
          >
            {char === " " ? " " : char}
          </span>
        </span>
      ))}
    </span>
  );
}
