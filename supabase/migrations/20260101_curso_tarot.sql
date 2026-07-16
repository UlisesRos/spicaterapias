-- Alumnos del curso de tarot
CREATE TABLE IF NOT EXISTS course_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  activo boolean NOT NULL DEFAULT false,
  curso_id text NOT NULL DEFAULT 'tarot-terapeutico',
  session_token uuid,
  last_login timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Videos del curso (IDs de YouTube guardados solo en servidor)
CREATE TABLE IF NOT EXISTS course_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  curso_id text NOT NULL DEFAULT 'tarot-terapeutico',
  titulo text NOT NULL,
  descripcion text,
  orden integer NOT NULL,
  youtube_id text NOT NULL,
  duracion text,
  created_at timestamptz DEFAULT now()
);

-- Contenido teórico por clase
CREATE TABLE IF NOT EXISTS course_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid REFERENCES course_videos(id) ON DELETE CASCADE,
  titulo text NOT NULL,
  cuerpo text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- RLS: solo el service role puede acceder (no anon)
ALTER TABLE course_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_content ENABLE ROW LEVEL SECURITY;

-- Seed: 13 videos placeholder (reemplazar youtube_id con los reales)
INSERT INTO course_videos (titulo, descripcion, orden, youtube_id, duracion) VALUES
  ('Clase 1 — Introducción al Tarot Terapéutico', 'Qué es el tarot terapéutico y cómo difiere del tarot predictivo.', 1, 'PLACEHOLDER_VIDEO_ID_01', '45:00'),
  ('Clase 2 — Los Arcanos Mayores I', 'El Loco, El Mago, La Sacerdotisa, La Emperatriz.', 2, 'PLACEHOLDER_VIDEO_ID_02', '50:00'),
  ('Clase 3 — Los Arcanos Mayores II', 'El Emperador, El Hierofante, Los Enamorados, El Carro.', 3, 'PLACEHOLDER_VIDEO_ID_03', '50:00'),
  ('Clase 4 — Los Arcanos Mayores III', 'La Justicia, El Ermitaño, La Rueda de la Fortuna, La Fuerza.', 4, 'PLACEHOLDER_VIDEO_ID_04', '50:00'),
  ('Clase 5 — Los Arcanos Mayores IV', 'El Colgado, La Muerte, La Templanza, El Diablo.', 5, 'PLACEHOLDER_VIDEO_ID_05', '50:00'),
  ('Clase 6 — Los Arcanos Mayores V', 'La Torre, La Estrella, La Luna, El Sol, El Juicio, El Mundo.', 6, 'PLACEHOLDER_VIDEO_ID_06', '55:00'),
  ('Clase 7 — Los Arcanos Menores I', 'Palos de Bastos y Copas: energías y arquetipos.', 7, 'PLACEHOLDER_VIDEO_ID_07', '48:00'),
  ('Clase 8 — Los Arcanos Menores II', 'Palos de Espadas y Oros: energías y arquetipos.', 8, 'PLACEHOLDER_VIDEO_ID_08', '48:00'),
  ('Clase 9 — Las Figuras de la Corte', 'Pajes, Caballeros, Reinas y Reyes: perfiles psicológicos.', 9, 'PLACEHOLDER_VIDEO_ID_09', '52:00'),
  ('Clase 10 — Lectura y Tiradas', 'Cómo armar una tirada con intención terapéutica.', 10, 'PLACEHOLDER_VIDEO_ID_10', '55:00'),
  ('Clase 11 — La Consulta Terapéutica', 'Contención, ética y límites en una lectura de tarot.', 11, 'PLACEHOLDER_VIDEO_ID_11', '48:00'),
  ('Clase 12 — Integración y Práctica', 'Ejercicios de integración. Diario de tarot.', 12, 'PLACEHOLDER_VIDEO_ID_12', '45:00'),
  ('Clase 13 — Cierre y Camino Propio', 'Reflexión final. Cómo continuar tu práctica.', 13, 'PLACEHOLDER_VIDEO_ID_13', '40:00');
