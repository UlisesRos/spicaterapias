"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, Loader2, ChevronDown } from "lucide-react"
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa"

/* ─── Schema ──────────────────────────────────────────────────────────── */

const schema = z.object({
  nombre: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("El email no es válido"),
  telefono: z.string().optional(),
  tema: z.string().min(1, "Seleccioná sobre qué querés consultar"),
  mensaje: z.string().min(5, "El mensaje es muy corto"),
  aceptaWhatsapp: z.boolean().optional(),
})

type FormValues = z.infer<typeof schema>

/* ─── Data ────────────────────────────────────────────────────────────── */

const TEMAS = [
  {
    group: "Terapias individuales",
    options: [
      { value: "constelaciones-individuales", label: "Constelaciones Familiares Individuales" },
      { value: "constelaciones-grupales", label: "Constelaciones Familiares Grupales" },
      { value: "biodecodificacion", label: "Biodecodificación" },
      { value: "carta-natal", label: "Carta Natal y Revolución Solar" },
      { value: "tarot", label: "Tarot" },
      { value: "reiki", label: "Reiki" },
      { value: "barras-de-access", label: "Barras de Access" },
    ],
  },
  {
    group: "Formaciones",
    options: [
      { value: "formacion-astrologia", label: "Formación en Astrología (Niveles 1, 2 y 3)" },
      { value: "formacion-biodecodificacion", label: "Formación en Biodecodificación Integral" },
      { value: "formacion-constelaciones", label: "Formación en Constelaciones Familiares" },
    ],
  },
  {
    group: "",
    options: [{ value: "todavia-no-lo-se", label: "Todavía no lo sé" }],
  },
]

const SOCIALS = [
  {
    name: "Instagram",
    handle: "@spica_terapias",
    href: "https://www.instagram.com/spica_terapias/",
    icon: FaInstagram,
    hoverColor: "#E1306C",
    hoverBg: "rgba(225,48,108,0.12)",
    hoverBorder: "rgba(225,48,108,0.25)",
  },
  {
    name: "YouTube",
    handle: "@spicaterapias",
    href: "https://www.youtube.com/@spicaterapias",
    icon: FaYoutube,
    hoverColor: "#FF0000",
    hoverBg: "rgba(255,0,0,0.10)",
    hoverBorder: "rgba(255,0,0,0.20)",
  },
  {
    name: "Facebook",
    handle: "spicaterapias",
    href: "https://www.facebook.com/spicaterapias",
    icon: FaFacebook,
    hoverColor: "#1877F2",
    hoverBg: "rgba(24,119,242,0.10)",
    hoverBorder: "rgba(24,119,242,0.22)",
  },
]

/* ─── Animation helpers ───────────────────────────────────────────────── */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
})

/* ─── Main component ──────────────────────────────────────────────────── */

export default function ContactoPage() {
  return (
    <div className="flex flex-col lg:flex-row lg:min-h-screen">
      <InfoPanel />
      <FormPanel />
    </div>
  )
}

/* ─── Left panel — Info + Socials ─────────────────────────────────────── */

function InfoPanel() {
  return (
    <aside
      className="order-2 lg:order-1 bg-spica-bg-dark lg:w-[42%] xl:w-[38%]
                 px-8 py-16 sm:px-10 lg:py-24 lg:px-12 xl:px-16
                 flex flex-col justify-between gap-16"
    >
      {/* Top: heading */}
      <div>
        <motion.p
          {...fadeUp(0.1)}
          className="font-sans text-[10px] uppercase tracking-[0.14em] text-white/25 mb-7"
        >
          Spica Terapias · Contacto
        </motion.p>

        <motion.h1
          {...fadeUp(0.22)}
          className="font-serif text-[clamp(2.8rem,5vw,4rem)] text-white leading-[1.06] tracking-tight mb-6"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          Hablemos.
        </motion.h1>

        <motion.p
          {...fadeUp(0.34)}
          className="font-sans text-base lg:text-lg text-white/50 leading-[1.6] max-w-sm"
        >
          Silvana lee personalmente cada mensaje y responde dentro del día.
          Podés escribirle con confianza: no hay consultas que no valgan la pena.
        </motion.p>
      </div>

      {/* Bottom: social cards */}
      <div>
        <motion.p
          {...fadeUp(0.45)}
          className="font-sans text-[10px] uppercase tracking-[0.14em] text-white/22 mb-5"
        >
          También en redes
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.5 } },
          }}
          className="space-y-2.5"
        >
          {SOCIALS.map((s) => (
            <SocialCard key={s.name} s={s} />
          ))}
        </motion.div>

        <motion.p
          {...fadeUp(0.82)}
          className="font-sans text-sm text-white/30 mt-6 leading-[1.55] max-w-xs"
        >
          Si querés ver más del trabajo de Silvana, Instagram es donde más se mueve.
        </motion.p>

        <motion.p
          {...fadeUp(0.92)}
          className="font-sans text-[10px] uppercase tracking-[0.12em] text-white/15 mt-10"
        >
          ✦ Rosario, Argentina
        </motion.p>
      </div>
    </aside>
  )
}

function SocialCard({ s }: { s: (typeof SOCIALS)[number] }) {
  const [hovered, setHovered] = useState(false)
  const Icon = s.icon

  return (
    <motion.a
      href={s.href}
      target="_blank"
      rel="noopener noreferrer"
      variants={{
        hidden: { opacity: 0, x: -16 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="flex items-center gap-4 p-3.5 rounded-xl border transition-colors duration-200"
      style={{ borderColor: hovered ? s.hoverBorder : "rgba(255,255,255,0.08)" }}
    >
      <span
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200"
        style={{ backgroundColor: hovered ? s.hoverBg : "rgba(255,255,255,0.06)" }}
      >
        <Icon
          className="w-4 h-4 transition-colors duration-200"
          style={{ color: hovered ? s.hoverColor : "rgba(255,255,255,0.45)" }}
        />
      </span>

      <div className="min-w-0">
        <p className="font-sans text-sm font-medium text-white/85 leading-snug">{s.name}</p>
        <p className="font-sans text-xs text-white/38">{s.handle}</p>
      </div>

      <ArrowRight
        className="w-3.5 h-3.5 ml-auto flex-shrink-0 transition-colors duration-200"
        style={{ color: hovered ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.18)" }}
        aria-hidden="true"
      />
    </motion.a>
  )
}

/* ─── Right panel — Form ──────────────────────────────────────────────── */

function FormPanel() {
  const [submitted, setSubmitted] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")

  return (
    <section
      className="order-1 lg:order-2 bg-spica-bg-base flex-1
                 px-6 py-16 sm:px-8 sm:py-20 lg:py-24 lg:px-12 xl:px-16
                 flex items-start lg:items-center"
    >
      <div className="w-full max-w-xl mx-auto lg:mx-0">
        <AnimatePresence mode="wait">
          {submitted ? (
            <SuccessMessage key="success" email={submittedEmail} />
          ) : (
            <ContactForm
              key="form"
              onSuccess={(email) => {
                setSubmittedEmail(email)
                setSubmitted(true)
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ─── Contact form ─────────────────────────────────────────────────────── */

function ContactForm({ onSuccess }: { onSuccess: (email: string) => void }) {
  const [apiError, setApiError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { aceptaWhatsapp: false },
  })

  const temaValue = watch("tema")
  const msgPlaceholder =
    temaValue === "todavia-no-lo-se" || !temaValue
      ? "Contame qué estás buscando o qué te trajo hasta acá..."
      : "¿Tenés alguna pregunta o querés coordinar un turno?"

  const onSubmit = async (data: FormValues) => {
    setApiError(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? "Error desconocido")
      }
      onSuccess(data.email)
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : "Error al enviar. Intentá de nuevo."
      )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Form heading */}
      <div className="mb-10">
        <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-spica-text-muted mb-4">
          Formulario de contacto
        </p>
        <h2 className="font-serif text-[clamp(1.9rem,3.5vw,2.6rem)] text-spica-text-primary leading-tight tracking-tight mb-3">
          Escribile a Silvana.
        </h2>
        <p className="font-sans text-base text-spica-text-secondary leading-relaxed">
          Completá el formulario y te responde dentro del día.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Nombre */}
        <Field label="Nombre completo" required error={errors.nombre?.message}>
          <input
            type="text"
            {...register("nombre")}
            placeholder="Cómo te llaman"
            autoComplete="name"
            className={fieldClass(!!errors.nombre)}
          />
        </Field>

        {/* Email + Teléfono */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Email" required error={errors.email?.message}>
            <input
              type="email"
              {...register("email")}
              placeholder="tu@email.com"
              autoComplete="email"
              className={fieldClass(!!errors.email)}
            />
          </Field>

          <Field
            label="Teléfono o WhatsApp"
            hint="opcional"
            error={errors.telefono?.message}
          >
            <input
              type="tel"
              {...register("telefono")}
              placeholder="+54 341..."
              autoComplete="tel"
              className={fieldClass(false)}
            />
          </Field>
        </div>

        {/* Tema */}
        <Field label="¿Sobre qué querés consultar?" required error={errors.tema?.message}>
          <div className="relative">
            <select
              {...register("tema")}
              defaultValue=""
              className={`${fieldClass(!!errors.tema)} appearance-none pr-10 cursor-pointer`}
            >
              <option value="" disabled>
                Elegí una opción...
              </option>
              {TEMAS.map((group) =>
                group.group ? (
                  <optgroup key={group.group} label={group.group}>
                    {group.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </optgroup>
                ) : (
                  group.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))
                )
              )}
            </select>
            <ChevronDown
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-spica-text-muted pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </Field>

        {/* Mensaje */}
        <Field label="Mensaje o pregunta" required error={errors.mensaje?.message}>
          <textarea
            {...register("mensaje")}
            rows={5}
            placeholder={msgPlaceholder}
            className={`${fieldClass(!!errors.mensaje)} resize-none`}
          />
        </Field>

        {/* Checkbox */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            {...register("aceptaWhatsapp")}
            className="mt-1 w-4 h-4 flex-shrink-0 cursor-pointer accent-[#e3392a]"
          />
          <span className="font-sans text-sm text-spica-text-secondary leading-relaxed group-hover:text-spica-text-primary transition-colors duration-150">
            Acepto que Silvana se contacte conmigo por WhatsApp si lo necesita
          </span>
        </label>

        {/* API error */}
        {apiError && (
          <p className="font-sans text-sm text-red-500 leading-relaxed">{apiError}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2.5
                     bg-spica-red hover:bg-spica-red-hover disabled:opacity-60
                     text-white font-sans font-medium text-base
                     px-8 py-4 rounded-xl
                     transition-colors duration-200
                     mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Enviando...
            </>
          ) : (
            <>
              Enviar consulta
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="font-sans text-xs text-spica-text-muted text-center leading-relaxed">
          Tu información nunca se comparte con terceros.
        </p>
      </form>
    </motion.div>
  )
}

/* ─── Success state ────────────────────────────────────────────────────── */

function SuccessMessage({ email }: { email: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="py-16 text-center"
    >
      <div className="w-14 h-14 rounded-full bg-spica-accent-sage/15 flex items-center justify-center mx-auto mb-7">
        <Check className="w-7 h-7 text-spica-accent-sage" aria-hidden="true" />
      </div>

      <h2 className="font-serif text-3xl text-spica-text-primary mb-4 leading-snug">
        Mensaje recibido.
      </h2>

      <p className="font-sans text-base text-spica-text-secondary leading-[1.6] max-w-sm mx-auto mb-2">
        Silvana lo lee personalmente y te escribe dentro del día.
      </p>

      <p className="font-sans text-sm text-spica-text-muted max-w-xs mx-auto leading-relaxed">
        También enviamos una confirmación a{" "}
        <span className="text-spica-text-secondary">{email}</span>.
      </p>
    </motion.div>
  )
}

/* ─── Field wrapper ────────────────────────────────────────────────────── */

function Field({
  label,
  hint,
  required,
  error,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block font-sans text-sm font-medium text-spica-text-secondary mb-2">
        {label}
        {required && (
          <span className="text-spica-red ml-1" aria-hidden="true">
            *
          </span>
        )}
        {hint && (
          <span className="font-normal text-spica-text-muted text-xs ml-1.5">({hint})</span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 font-sans text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

/* ─── Field base class ─────────────────────────────────────────────────── */

function fieldClass(hasError: boolean) {
  return [
    "block w-full",
    "font-sans text-sm text-spica-text-primary",
    "bg-white border rounded-xl px-4 py-3.5",
    "focus:outline-none transition-colors duration-200",
    "placeholder:text-spica-text-muted/55",
    hasError
      ? "border-red-400 focus:border-red-400"
      : "border-spica-border focus:border-spica-text-primary",
  ].join(" ")
}
