import Image from "next/image";
import Link from "next/link";
import Constellation from "@/components/aula/Constellation";

export default function AulaAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {/* Panel de cielo */}
      <aside className="relative isolate hidden overflow-hidden bg-spica-night text-spica-star lg:flex lg:flex-col lg:justify-between lg:p-14">
        <Constellation label={false} className="absolute inset-0 -z-10 h-full w-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(65%_40%_at_25%_85%,var(--color-spica-night)_35%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_20%_100%,rgba(227,57,42,0.18),transparent_65%)]"
        />
        <Link href="/" className="inline-flex items-center gap-3 self-start" aria-label="Volver a Spica Terapias">
          <Image src="/images/logo.png" alt="" width={860} height={948} className="h-11 w-auto brightness-0 invert opacity-90" />
          <span className="font-serif text-2xl leading-none">Aula Spica</span>
        </Link>
        <div className="max-w-md">
          <p className="aula-balance font-serif text-[2.6rem] leading-[1.08]">
            Cada encuentro queda guardado, para que vuelvas a él cuando lo necesites.
          </p>
          <p className="mt-5 font-sans text-sm leading-relaxed text-spica-star/60">
            Spica es la estrella más brillante de la constelación de Virgo.
          </p>
        </div>
      </aside>

      {/* Formulario */}
      <main className="flex flex-col px-5 py-8 sm:px-10">
        <Link href="/" className="inline-flex items-center gap-3 self-start lg:hidden" aria-label="Volver a Spica Terapias">
          <Image src="/images/logo.png" alt="" width={860} height={948} className="h-10 w-auto" />
          <span className="font-serif text-xl leading-none text-spica-text-primary">Aula</span>
        </Link>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </main>
    </div>
  );
}
