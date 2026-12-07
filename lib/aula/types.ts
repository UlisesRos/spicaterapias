// Tipos compartidos de la plataforma de cursos (servidor y cliente).

import type { ProximaClase } from "./horarios";

export type CourseEstado = "borrador" | "activo" | "finalizado";
export type VideoProvider = "youtube" | "vimeo";

export type Course = {
  id: string;
  slug: string;
  titulo: string;
  subtitulo: string | null;
  descripcion: string | null;
  modalidad: string | null;
  fecha_inicio: string | null;
  estado: CourseEstado;
  orden: number;
  created_at: string;
};

export type Lesson = {
  id: string;
  course_id: string;
  titulo: string;
  descripcion: string | null;
  orden: number;
  duracion: string | null;
  video_ref: string | null;
  video_provider: VideoProvider;
  pdf_path: string | null;
  pdf_nombre: string | null;
  fecha_clase: string | null;
  publicado: boolean;
};

export type ContentBlock = {
  id: string;
  titulo: string;
  cuerpo: string;
};

/** Clase tal como la ve el alumno en listados (sin la referencia al video). */
export type LessonSummary = {
  id: string;
  orden: number;
  titulo: string;
  descripcion: string | null;
  duracion: string | null;
  fecha_clase: string | null;
  tieneVideo: boolean;
  tieneMaterial: boolean;
  completada: boolean;
  vista: boolean;
};

/** Horario de cursada del alumno, ya resuelto para mostrar. */
export type HorarioAlumno = {
  /** "Martes · 18:00 a 20:00" */
  texto: string;
  proxima: ProximaClase | null;
};

export type EnrolledCourse = Course & { horario: HorarioAlumno | null };

export type StudentCourse = EnrolledCourse & {
  totalClases: number;
  completadas: number;
  ultimaClase: { id: string; orden: number; titulo: string } | null;
  ultimaVista: string | null;
};
