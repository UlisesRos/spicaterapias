import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { AuthHeading } from "./AuthForm";
import { getWaAulaUrl } from "@/lib/whatsapp";

export default function InvalidLink({ recuperacion = false }: { recuperacion?: boolean }) {
  return (
    <>
      <AuthHeading title="Este enlace ya no es válido.">
        Los enlaces se usan una sola vez y vencen pasado un tiempo. {recuperacion ? "Pedí uno nuevo desde el ingreso." : "Pedile a Silvana que te envíe uno nuevo."}
      </AuthHeading>
      <div className="aula-rise flex flex-col gap-3 sm:flex-row">
        <Link
          href={recuperacion ? "/aula/recuperar" : "/aula/ingresar"}
          className="aula-press inline-flex items-center justify-center rounded-xl bg-spica-red px-5 py-3 font-sans text-sm text-white hover:bg-spica-red-hover"
        >
          {recuperacion ? "Pedir un enlace nuevo" : "Ir al ingreso"}
        </Link>
        <a
          href={getWaAulaUrl("mi enlace de acceso venció")}
          target="_blank"
          rel="noopener noreferrer"
          className="aula-press inline-flex items-center justify-center gap-2 rounded-xl border border-spica-border px-5 py-3 font-sans text-sm text-spica-text-primary hover:border-spica-text-muted"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Escribir a Silvana
        </a>
      </div>
    </>
  );
}
