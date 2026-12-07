-- ════════════════════════════════════════════════════════════════
-- Horarios de cursada
--
-- Cada curso puede tener una o más opciones de día y horario semanal
-- (ej.: martes 09:00–11:00 y martes 18:00–20:00). Al dar acceso, se
-- asigna a cada alumno el horario al que asiste.
--
-- Idempotente: se puede correr más de una vez.
-- ════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS course_schedules (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id    uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  -- Día de la semana ISO: 1 = lunes … 7 = domingo
  dia          smallint NOT NULL CHECK (dia BETWEEN 1 AND 7),
  hora_inicio  time NOT NULL,
  hora_fin     time NOT NULL,
  orden        int NOT NULL DEFAULT 0,
  created_at   timestamptz NOT NULL DEFAULT now(),
  CHECK (hora_fin > hora_inicio)
);

CREATE INDEX IF NOT EXISTS course_schedules_course_idx ON course_schedules (course_id, orden);

ALTER TABLE course_schedules ENABLE ROW LEVEL SECURITY;

-- Horario asignado a cada alumno dentro del curso. Si se borra el horario,
-- el alumno queda sin horario (no pierde el acceso).
ALTER TABLE course_enrollments
  ADD COLUMN IF NOT EXISTS schedule_id uuid REFERENCES course_schedules(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS course_enrollments_schedule_idx ON course_enrollments (schedule_id);

-- Horarios iniciales de los intensivos de verano. Solo se cargan si la tabla
-- está vacía, para no recrear horarios que el admin haya borrado después.
INSERT INTO course_schedules (course_id, dia, hora_inicio, hora_fin, orden)
SELECT c.id, v.dia, v.hora_inicio::time, v.hora_fin::time, v.orden
FROM courses c
JOIN (VALUES
  ('tarot-terapeutico-intensivo', 2, '09:00', '11:00', 0),
  ('tarot-terapeutico-intensivo', 2, '18:00', '20:00', 1),
  ('constelaciones-familiares',   1, '09:00', '11:00', 0),
  ('constelaciones-familiares',   1, '18:00', '20:00', 1)
) AS v(slug, dia, hora_inicio, hora_fin, orden) ON v.slug = c.slug
WHERE NOT EXISTS (SELECT 1 FROM course_schedules);
