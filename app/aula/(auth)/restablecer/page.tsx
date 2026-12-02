import type { Metadata } from "next";
import { peekToken } from "@/lib/aula/auth";
import PasswordForm from "@/components/aula/PasswordForm";
import InvalidLink from "@/components/aula/InvalidLink";

export const metadata: Metadata = { title: "Nueva contraseña" };

type Props = { searchParams: Promise<{ token?: string }> };

export default async function RestablecerPage({ searchParams }: Props) {
  const { token } = await searchParams;
  const info = await peekToken(token);
  if (!info || !token) return <InvalidLink recuperacion />;

  return <PasswordForm token={token} email={info.student.email} nombre={info.student.nombre} modo="recuperacion" />;
}
