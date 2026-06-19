"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaWhatsapp } from "react-icons/fa"

const WA_URL =
  "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n."

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="fixed bottom-6 right-6 z-[9000]"
          aria-label="Abrir WhatsApp"
        >
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-0"
            style={{ animation: "wa-pulse 3s ease-out 1s infinite" }}
            aria-hidden="true"
          />

          {/* Tooltip */}
          <span
            className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2
                       whitespace-nowrap rounded-lg bg-spica-bg-dark px-3 py-2
                       font-sans text-xs font-medium text-white/85
                       opacity-0 group-hover:opacity-100
                       shadow-lg transition-opacity duration-200"
            role="tooltip"
          >
            Escribinos por WhatsApp
          </span>

          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribinos por WhatsApp"
            className="group relative flex items-center justify-center
                       w-14 h-14 sm:w-14 sm:h-14
                       rounded-full bg-[#25D366] hover:bg-[#20b858]
                       shadow-[0_4px_20px_rgba(37,211,102,0.45)]
                       transition-all duration-200
                       hover:scale-105 hover:shadow-[0_6px_28px_rgba(37,211,102,0.55)]"
          >
            <FaWhatsapp className="w-7 h-7 text-white" aria-hidden="true" />

            {/* Tooltip — activated on hover of the anchor */}
            <span
              className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2
                         whitespace-nowrap rounded-lg bg-spica-bg-dark px-3 py-2
                         font-sans text-xs font-medium text-white/85
                         opacity-0 group-hover:opacity-100
                         shadow-lg transition-opacity duration-200"
              role="tooltip"
            >
              Escribinos por WhatsApp
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
