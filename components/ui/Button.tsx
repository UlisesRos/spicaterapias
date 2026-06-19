import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline-white";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-spica-red hover:bg-spica-red-hover text-white px-7 py-3.5 rounded-xl",
  secondary:
    "border border-spica-text-primary text-spica-text-primary hover:bg-spica-text-primary hover:text-spica-bg-base px-7 py-3.5 rounded-xl",
  ghost:
    "text-spica-text-primary hover:text-spica-red",
  "outline-white":
    "border border-white text-white hover:bg-white hover:text-spica-red px-7 py-3.5 rounded-xl",
};

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium transition-colors duration-200 cursor-pointer";

export default function Button({
  variant = "primary",
  href,
  target,
  rel,
  onClick,
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href) {
    const isExternal =
      href.startsWith("http") || href.startsWith("https://") || href.startsWith("//");
    if (isExternal) {
      return (
        <a href={href} target={target} rel={rel} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
