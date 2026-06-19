import { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
  light?: boolean;
}

export default function SectionLabel({
  children,
  className = "",
  light = false,
}: SectionLabelProps) {
  return (
    <span
      className={`font-sans text-xs uppercase tracking-widest ${
        light ? "text-spica-text-muted/60" : "text-spica-text-muted"
      } ${className}`}
    >
      {children}
    </span>
  );
}
