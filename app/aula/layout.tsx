import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Aula", template: "%s · Aula Spica" },
  robots: { index: false, follow: false },
};

export default function AulaRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-[100dvh] flex-col bg-spica-bg-base">{children}</div>;
}
