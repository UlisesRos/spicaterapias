"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";

/* Piezas compartidas por los formularios de ingreso / activación. */

export function AuthHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="aula-rise mb-9">
      <h1 className="aula-balance font-serif text-[2.5rem] leading-[1.05] tracking-[-0.01em] text-spica-text-primary">
        {title}
      </h1>
      {children && <div className="mt-3 font-sans text-[15px] leading-relaxed text-spica-text-secondary">{children}</div>}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-spica-border bg-spica-bg-card px-4 py-3.5 font-sans text-[15px] text-spica-text-primary placeholder:text-spica-text-muted transition-[border-color,box-shadow] duration-200 focus:border-spica-red/60 focus:outline-none focus:ring-4 focus:ring-spica-red/10 read-only:bg-spica-bg-section read-only:text-spica-text-secondary";

export function Field({
  label,
  error,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }) {
  const [show, setShow] = useState(false);
  const isPassword = props.type === "password";
  const id = props.id ?? props.name;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-sans text-sm text-spica-text-primary">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          id={id}
          type={isPassword && show ? "text" : props.type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputCls} ${isPassword ? "pr-12" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center text-spica-text-muted hover:text-spica-text-primary"
            aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-sans text-xs text-spica-red">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 font-sans text-xs text-spica-text-muted">{hint}</p>
      )}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="aula-press group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-spica-red py-3.5 font-sans text-[15px] text-white hover:bg-spica-red-hover disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <>
          {children}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </>
      )}
    </button>
  );
}

export function FormMessage({ tone = "error", children }: { tone?: "error" | "info"; children: React.ReactNode }) {
  return (
    <motion.p
      role={tone === "error" ? "alert" : "status"}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className={`rounded-xl px-4 py-3 font-sans text-sm leading-relaxed ${
        tone === "error" ? "bg-spica-red/[0.07] text-spica-red-hover" : "bg-spica-bg-section text-spica-text-secondary"
      }`}
    >
      {children}
    </motion.p>
  );
}
