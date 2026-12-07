# Aula Spica: plataforma de cursos

Plataforma privada donde los alumnos de cada curso ven las clases grabadas y su material.
Alumnos: `/aula` · Administración: `/admin/cursos`.

## Puesta en marcha (una sola vez)

1. **Migración de base de datos.** En Supabase → SQL Editor, pegá y ejecutá
   `supabase/migrations/20261202_plataforma_cursos.sql`. Es segura de correr más de una vez y
   conserva los alumnos y clases del curso de tarot que ya existían. Crea además el bucket
   privado `course-materials` para los PDFs.

   Después ejecutá `supabase/migrations/20261207_horarios_cursos.sql`: agrega los días y
   horarios de cursada (y carga los de los intensivos de Tarot y Constelaciones).
2. **Variables de entorno** (Vercel → Settings → Environment Variables):

   | Variable | Para qué |
   |---|---|
   | `JWT_SECRET` | Ya existe. Firma las sesiones. |
   | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Ya existen. |
   | `NEXT_PUBLIC_SITE_URL` | Recomendado: `https://spicaterapias.com.ar`. Se usa para armar los enlaces de invitación. |
   | `RESEND_API_KEY`, `RESEND_FROM_SILVANA`, `RESEND_FROM` | Opcional. `RESEND_FROM_SILVANA` firma los mails del aula; `RESEND_FROM` el aviso del formulario de contacto. Si están, las invitaciones y la recuperación de contraseña se envían por email. El remitente debe ser de un dominio verificado en Resend. Sin esto, el enlace se comparte por WhatsApp desde el admin. |

## Cursos iniciales

La migración deja tres cursos:

| Curso | Dirección | Estado inicial |
|---|---|---|
| Tarot Terapéutico (online grabado, el que ya existía) | `/aula/tarot-terapeutico` | Activo, con sus alumnos y clases de siempre |
| Tarot Terapéutico · Intensivo de verano | `/aula/tarot-terapeutico-intensivo` | Borrador, sin clases |
| Constelaciones Familiares · Intensivo de verano | `/aula/constelaciones-familiares` | Borrador, sin clases |

Son cursos independientes: tener acceso a uno no da acceso a los otros. Si más adelante el tarot
online se deja de usar, se pasa a Borrador o se borra desde Ajustes sin afectar a los intensivos.

## Flujo de uso

1. **Crear el curso** en `/admin/cursos` → "Nuevo curso". Queda en *Borrador*.
2. **Cargar las clases** (pestaña Clases). Se pueden crear de antemano con su fecha y marcarlas
   *visibles*: el alumno las ve como "próximamente". Después de cada encuentro:
   - subir la grabación a YouTube como **No listado** (o a Vimeo) y pegar el link;
   - subir el PDF de la clase (hasta 50 MB) y/o escribir el material en texto.
3. **Pasar el curso a Activo.**
4. **Dar acceso** (pestaña Alumnos) a cada persona que paga: nombre + email. Se genera un enlace
   personal (vence en 14 días) para que cree su contraseña. Se envía por email si Resend está
   configurado, y siempre se puede copiar o mandar por WhatsApp.
   Quien se suma con el curso empezado ve todas las clases anteriores grabadas.

## Seguridad

- **Una sola sesión por cuenta.** Cada ingreso invalida la sesión anterior; el aula lo verifica cada
  20 segundos y expulsa la sesión vieja con un aviso.
- **Contraseñas** con bcrypt; los enlaces de invitación y recuperación son de un solo uso y en la
  base solo se guarda su hash.
- **Bloqueo** de 15 minutos tras 5 intentos fallidos de contraseña.
- **PDFs** en un bucket privado, servidos con enlaces firmados que vencen a los 5 minutos, solo para
  alumnos con inscripción activa.
- **Videos**: el link solo se entrega a alumnos inscriptos, con el email del alumno como marca de
  agua que cambia de lugar. Límite conocido: un video No listado de YouTube lo puede ver cualquiera
  que consiga el link. Si eso pasa a ser un problema, la plataforma ya acepta Vimeo (con privacidad
  por dominio, plan pago) y se puede sumar Bunny Stream (enlaces firmados, unos pocos USD por mes).
- Todas las tablas tienen RLS activo sin políticas: solo el servidor (service role) accede.
- En el admin se ve por alumno el último ingreso, el dispositivo y la cantidad de ingresos, para
  detectar cuentas compartidas, y se puede cerrar su sesión o pausar su acceso.

## Estructura del código

- `lib/aula/`: autenticación, datos, videos, emails y helpers de admin.
- `app/aula/(auth)/`: ingresar, activar, recuperar, restablecer.
- `app/aula/(app)/`: mis cursos, curso, clase (protegidos).
- `app/api/aula/`: login/logout/sesión, progreso, material (PDF).
- `app/api/admin/{cursos,clases,inscripciones,alumnos}`: gestión.
- `components/aula/`: interfaz del alumno. `components/admin/aula/`: interfaz del admin.
- Las URLs viejas (`/cursos/tarot-terapeutico/acceso` y `/aula`) redirigen a las nuevas.

## Días y horarios

- Cada curso puede tener varias opciones de día y horario semanal (Ajustes → Días y horarios,
  o al crearlo).
- Al dar acceso, se elige a qué horario va el alumno. Se puede cambiar después desde el menú
  de su fila, y la lista se puede filtrar por horario.
- El alumno ve en su aula su horario y la fecha de su próxima clase en vivo (hora de
  Argentina). Si el curso tiene fecha de inicio, la primera clase no se muestra antes de esa
  fecha; si el curso está Finalizado, no se muestra próxima clase.
