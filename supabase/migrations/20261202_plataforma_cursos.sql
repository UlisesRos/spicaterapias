-- ════════════════════════════════════════════════════════════════════════
--  Plataforma de cursos de Spica (multi-curso)
--
--  Evoluciona el esquema del curso de Tarot Terapéutico a una plataforma
--  para todos los cursos de Silvana. Es idempotente: se puede correr más de
--  una vez sin romper nada. Conserva alumnos, clases y contenido existentes.
--
--  Cómo aplicarla: Supabase → SQL Editor → pegar este archivo → Run.
-- ════════════════════════════════════════════════════════════════════════

-- ── 1. Cursos ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  titulo text NOT NULL,
  subtitulo text,
  descripcion text,
  modalidad text,
  fecha_inicio date,
  -- borrador: solo lo ve el admin · activo: visible para inscriptos
  -- finalizado: visible para inscriptos, sin clases nuevas
  estado text NOT NULL DEFAULT 'borrador'
    CHECK (estado IN ('borrador', 'activo', 'finalizado')),
  orden integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Cursos iniciales:
--  · tarot-terapeutico: el curso online grabado que ya existía. Conserva sus
--    alumnos y sus clases (se migran más abajo).
--  · Intensivos de verano (presencial y online): arrancan vacíos y en
--    borrador; las clases se graban y se suben a medida que se dan.
INSERT INTO courses (slug, titulo, subtitulo, modalidad, estado, orden)
SELECT v.slug, v.titulo, v.subtitulo, v.modalidad, v.estado, v.orden
FROM (VALUES
  ('tarot-terapeutico', 'Tarot Terapéutico',
   'Formación online grabada, a tu ritmo.',
   'Online · a tu ritmo', 'activo', 1),
  ('tarot-terapeutico-intensivo', 'Tarot Terapéutico · Intensivo de verano',
   'El Tarot como lenguaje simbólico para el autoconocimiento.',
   'Presencial y online', 'borrador', 2),
  ('constelaciones-familiares', 'Constelaciones Familiares · Intensivo de verano',
   'El orden del amor en los sistemas familiares.',
   'Presencial y online', 'borrador', 3)
) AS v(slug, titulo, subtitulo, modalidad, estado, orden)
-- Solo en una base sin cursos: si se vuelve a correr, no recrea cursos borrados.
WHERE NOT EXISTS (SELECT 1 FROM courses)
ON CONFLICT (slug) DO NOTHING;

-- ── 2. Alumnos (cuentas) ────────────────────────────────────────────────
-- La tabla course_students pasa a ser la cuenta del alumno, única para
-- todos los cursos. password_hash queda NULL hasta que el alumno crea su
-- contraseña desde el enlace de invitación.
CREATE TABLE IF NOT EXISTS course_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text,
  activo boolean NOT NULL DEFAULT true,
  session_token uuid,
  last_login timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE course_students ALTER COLUMN password_hash DROP NOT NULL;
ALTER TABLE course_students ALTER COLUMN activo SET DEFAULT true;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS failed_attempts integer NOT NULL DEFAULT 0;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS locked_until timestamptz;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS login_count integer NOT NULL DEFAULT 0;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS last_ip text;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS last_user_agent text;
ALTER TABLE course_students ADD COLUMN IF NOT EXISTS last_seen_at timestamptz;

-- ── 3. Inscripciones (qué alumno tiene acceso a qué curso) ──────────────
CREATE TABLE IF NOT EXISTS course_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES course_students(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, course_id)
);
CREATE INDEX IF NOT EXISTS course_enrollments_course_idx ON course_enrollments(course_id);

-- Migrar alumnos existentes del curso de tarot a inscripciones
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'course_students' AND column_name = 'curso_id'
  ) THEN
    INSERT INTO course_enrollments (student_id, course_id, activo)
    SELECT s.id, c.id, true
    FROM course_students s
    JOIN courses c ON c.slug = COALESCE(s.curso_id, 'tarot-terapeutico')
    ON CONFLICT (student_id, course_id) DO NOTHING;

    -- La columna vieja ya no se usa: se elimina para que volver a correr
    -- esta migración no reinscriba a nadie.
    ALTER TABLE course_students DROP COLUMN curso_id;
  END IF;
END $$;

-- ── 4. Clases (antes course_videos) ─────────────────────────────────────
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'course_videos')
     AND NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'course_lessons') THEN
    ALTER TABLE course_videos RENAME TO course_lessons;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS course_lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  descripcion text,
  orden integer NOT NULL,
  duracion text,
  created_at timestamptz DEFAULT now()
);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'course_lessons' AND column_name = 'youtube_id'
  ) THEN
    ALTER TABLE course_lessons RENAME COLUMN youtube_id TO video_ref;
  END IF;
END $$;

ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS course_id uuid REFERENCES courses(id) ON DELETE CASCADE;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS video_ref text;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS video_provider text NOT NULL DEFAULT 'youtube';
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS pdf_path text;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS pdf_nombre text;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS fecha_clase date;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS publicado boolean NOT NULL DEFAULT true;
ALTER TABLE course_lessons ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE course_lessons ALTER COLUMN video_ref DROP NOT NULL;

DO $$
BEGIN
  ALTER TABLE course_lessons
    ADD CONSTRAINT course_lessons_provider_chk CHECK (video_provider IN ('youtube', 'vimeo'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- Asignar las clases viejas (curso_id texto) al curso correspondiente
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'course_lessons' AND column_name = 'curso_id'
  ) THEN
    UPDATE course_lessons l SET course_id = c.id
    FROM courses c
    WHERE l.course_id IS NULL AND c.slug = COALESCE(l.curso_id, 'tarot-terapeutico');
    ALTER TABLE course_lessons DROP COLUMN curso_id;
  END IF;
END $$;

-- Clases viejas sin curso reconocible → al curso de tarot (el único que existía).
UPDATE course_lessons
SET course_id = (SELECT id FROM courses WHERE slug = 'tarot-terapeutico')
WHERE course_id IS NULL;

-- Los IDs de ejemplo del seed original no son videos reales
UPDATE course_lessons SET video_ref = NULL WHERE video_ref LIKE 'PLACEHOLDER%';

ALTER TABLE course_lessons ALTER COLUMN course_id SET NOT NULL;
CREATE INDEX IF NOT EXISTS course_lessons_course_idx ON course_lessons(course_id, orden);

-- ── 5. Material de lectura en texto (por clase) ─────────────────────────
CREATE TABLE IF NOT EXISTS course_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid REFERENCES course_lessons(id) ON DELETE CASCADE,
  titulo text NOT NULL DEFAULT '',
  cuerpo text NOT NULL,
  created_at timestamptz DEFAULT now()
);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'course_content' AND column_name = 'video_id'
  ) THEN
    ALTER TABLE course_content RENAME COLUMN video_id TO lesson_id;
  END IF;
END $$;

ALTER TABLE course_content ADD COLUMN IF NOT EXISTS orden integer NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS course_content_lesson_idx ON course_content(lesson_id, orden);

-- ── 6. Progreso del alumno ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lesson_progress (
  student_id uuid NOT NULL REFERENCES course_students(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES course_lessons(id) ON DELETE CASCADE,
  completed_at timestamptz,
  last_viewed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, lesson_id)
);
CREATE INDEX IF NOT EXISTS lesson_progress_recent_idx ON lesson_progress(student_id, last_viewed_at DESC);

-- ── 7. Enlaces de un solo uso (invitación / recuperar contraseña) ───────
-- Se guarda solo el hash SHA-256 del token: si la base se filtra, los
-- enlaces no se pueden reconstruir.
CREATE TABLE IF NOT EXISTS course_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES course_students(id) ON DELETE CASCADE,
  token_hash text UNIQUE NOT NULL,
  tipo text NOT NULL CHECK (tipo IN ('invitacion', 'recuperacion')),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS course_tokens_student_idx ON course_tokens(student_id, tipo);

-- Como máximo un enlace vigente por alumno y tipo.
UPDATE course_tokens t SET used_at = now()
WHERE used_at IS NULL AND EXISTS (
  SELECT 1 FROM course_tokens n
  WHERE n.student_id = t.student_id AND n.tipo = t.tipo AND n.used_at IS NULL AND n.created_at > t.created_at
);
CREATE UNIQUE INDEX IF NOT EXISTS course_tokens_vigente_uniq
  ON course_tokens(student_id, tipo) WHERE used_at IS NULL;

-- ── 7b. Intentos fallidos de login (incremento atómico) ─────────────────
CREATE OR REPLACE FUNCTION aula_login_fallido(p_student uuid, p_max integer, p_minutos integer)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE course_students
  SET failed_attempts = CASE WHEN failed_attempts + 1 >= p_max THEN 0 ELSE failed_attempts + 1 END,
      locked_until    = CASE WHEN failed_attempts + 1 >= p_max
                             THEN now() + make_interval(mins => p_minutos)
                             ELSE locked_until END
  WHERE id = p_student;
$$;
REVOKE ALL ON FUNCTION aula_login_fallido(uuid, integer, integer) FROM PUBLIC, anon, authenticated;

-- ── 8. Seguridad: RLS sin políticas = solo el service role accede ──────
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_tokens ENABLE ROW LEVEL SECURITY;

-- ── 9. Storage: bucket PRIVADO para los PDFs de las clases ──────────────
-- Los archivos solo se sirven con URLs firmadas que vencen en minutos,
-- generadas por el servidor después de verificar la inscripción.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('course-materials', 'course-materials', false, 52428800, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
