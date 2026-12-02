import { redirect } from "next/navigation";
import { getStudentSession } from "@/lib/aula/auth";
import AulaHeader from "@/components/aula/AulaHeader";
import SessionGuard from "@/components/aula/SessionGuard";

export default async function AulaAppLayout({ children }: { children: React.ReactNode }) {
  const session = await getStudentSession();
  // JWT válido pero sesión desplazada por otro dispositivo, o cuenta pausada.
  if (!session) redirect("/aula/ingresar?motivo=sesion");

  return (
    <>
      <AulaHeader nombre={session.nombre} email={session.email} />
      <SessionGuard />
      <div className="flex-1">{children}</div>
    </>
  );
}
