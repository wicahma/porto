"use client";

import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { ADMIN_NAV_ITEMS } from "@/constants/admin-nav";
import { logoutAction } from "@/lib/server/auth-actions";

export function useAdminNav() {
  const pathname = usePathname();

  const items = ADMIN_NAV_ITEMS.map((item) => ({
    ...item,
    isActive: Boolean(pathname?.startsWith(item.href)),
  }));

  const handleSignOut = async () => {
    await logoutAction();
    toast.success("Signed out successfully");
    window.location.href = "/login";
  };

  return { data: { items }, handlers: { handleSignOut } };
}
