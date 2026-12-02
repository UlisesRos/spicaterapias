import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getStudentSession } from "@/lib/aula/auth";
import { getEnrolledCourse, getLessonSummaries } from "@/lib/aula/data";
import CourseView from "@/components/aula/CourseView";

type Props = { params: Promise<{ curso: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso } = await params;
  return { title: curso.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()) };
}

export default async function CursoPage({ params }: Props) {
  const session = await getStudentSession();
  if (!session) redirect("/aula/ingresar?motivo=sesion");

  const { curso: slug } = await params;
  const curso = await getEnrolledCourse(slug, session.studentId);
  if (!curso) notFound();

  const clases = await getLessonSummaries(curso.id, session.studentId);
  return <CourseView curso={curso} clases={clases} />;
}
