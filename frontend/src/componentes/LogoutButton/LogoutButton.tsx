"use client";

import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.services";
import "@/componentes/LogoutButton/LogoutButton.css";

export default function LogoutButton() {
  const router = useRouter();

  async function sair() {
    try {
      await authService.logout();
    } finally {
      router.push("/login");
    }
  }

  return (
    <button className="logout-btn" onClick={sair}>
      Sair
    </button>
  );
}
