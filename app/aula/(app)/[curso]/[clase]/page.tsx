import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getStudentSession } from "@/lib/aula/auth";
import { getEnrolledCourse, getLessonDetail, getLessonSummaries, markViewed } from "@/lib/aula/data";
import LessonView from "@/components/aula/LessonView";

type Props = { params: Promise<{ curso: string; clase: string }> };

export const metadata: Metadata = { title: "Clase" };

export default async function ClasePage({ params }: Props) {
  const session = await getStudentSession();
  if (!session) redirect("/aula/ingresar?motivo=sesion");

  const { curso: slug, clase: claseId } = await params;
  const curso = await getEnrolledCourse(slug, session.studentId);
  if (!curso) notFound();

  const [detalle, clases] = await Promise.all([
    getLessonDetail(curso.id, claseId),
    getLessonSummaries(curso.id, session.studentId),
  ]);
  if (!detalle) notFound();

  // Registrar la visita para "retomá donde lo dejaste".
  await markViewed(session.studentId, detalle.id);

  return (
    <LessonView
      key={detalle.id}
      curso={{ slug: curso.slug, titulo: curso.titulo }}
      clase={detalle}
      clases={clases}
      alumno={{ email: session.email, nombre: session.nombre }}
    />
  );
}
