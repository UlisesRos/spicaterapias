import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AulaNotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-start px-4 py-24 sm:px-8">
      <h1 className="font-serif text-4xl leading-tight text-spica-text-primary">No encontramos esta página.</h1>
      <p className="mt-3 font-sans text-[15px] leading-relaxed text-spica-text-secondary">
        Puede que la clase todavía no esté publicada o que no tengas acceso a este curso.
      </p>
      <Link
        href="/aula"
        className="aula-press mt-8 inline-flex items-center gap-2 rounded-full bg-spica-red px-5 py-3 font-sans text-sm text-white hover:bg-spica-red-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a mis cursos
      </Link>
    </main>
  );
}
