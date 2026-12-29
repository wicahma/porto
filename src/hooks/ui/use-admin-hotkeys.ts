"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSecretHotkeys } from "@/hooks/secret-hotkeys.hook";

export function useAdminHotkeys(): void {
  const router = useRouter();
  const goToLogin = useCallback(() => {
    router.push("/login");
  }, [router]);
  useSecretHotkeys(process.env.NEXT_PUBLIC_HOTKEYS ?? "", goToLogin);
}
