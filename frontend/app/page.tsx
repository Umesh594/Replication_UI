"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/stores/useAppStore";

export default function HomePage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  useEffect(() => {
    // Redirect only ONCE depending on auth state
    if (isAuthenticated === true) {
      router.replace("/dashboard");
    } else if (isAuthenticated === false) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  return null; // no UI here, just routing
}
