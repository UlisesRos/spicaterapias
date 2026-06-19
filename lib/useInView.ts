import { useEffect, useRef, useState } from "react";

/**
 * Hook mínimo de IntersectionObserver.
 * Un solo observer por llamada, se desconecta al primer match (once: true).
 * Reemplaza el whileInView de Framer Motion para animaciones de scroll.
 */
export function useInView(rootMargin = "-60px 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView] as const;
}
