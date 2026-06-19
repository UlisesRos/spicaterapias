"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function FormacionesPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/#cursos");
  }, [router]);
  return null;
}
