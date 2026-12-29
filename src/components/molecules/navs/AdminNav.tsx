"use client";

import { Button } from "@/components/atoms/buttons/button";
import { ADMIN_NAV_SIGN_OUT_ICON } from "@/constants/admin-nav";
import { useAdminNav } from "@/hooks/ui/use-admin-nav";
import { cn } from "@/utils/helper/cn";
import { Link } from "next-view-transitions";

export function AdminNav() {
  const {
    data: { items },
    handlers: { handleSignOut },
  } = useAdminNav();
  const LogOut = ADMIN_NAV_SIGN_OUT_ICON;

  return (
    <nav className="bg-neutral-900 border-b border-neutral-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "text-neutral-400 hover:text-white hover:bg-neutral-800",
                    item.isActive && "bg-neutral-800 text-white",
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>

        <Button
          variant="ghost"
          onClick={handleSignOut}
          className="text-neutral-400 hover:text-white hover:bg-neutral-800"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </nav>
  );
}
