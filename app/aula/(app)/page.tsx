import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStudentSession } from "@/lib/aula/auth";
import { getStudentCourses } from "@/lib/aula/data";
import CoursesHome from "@/components/aula/CoursesHome";

export const metadata: Metadata = { title: "Mis cursos" };

function saludo() {
  const hora = Number(
    new Intl.DateTimeFormat("es-AR", { hour: "numeric", hour12: false, timeZone: "America/Argentina/Buenos_Aires" }).format(
      new Date()
    )
  );
  if (hora >= 5 && hora < 13) return "Buen día";
  if (hora >= 13 && hora < 20) return "Buenas tardes";
  return "Buenas noches";
}

export default async function MisCursosPage() {
  const session = await getStudentSession();
  if (!session) redirect("/aula/ingresar?motivo=sesion");

  const cursos = await getStudentCourses(session.studentId);
  return <CoursesHome saludo={saludo()} nombre={session.nombre.split(" ")[0]} cursos={cursos} />;
}
