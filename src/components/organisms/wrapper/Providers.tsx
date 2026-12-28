"use client";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import React from "react";
import { useSecretHotkeys } from "@/hooks/secret-hotkeys.hook";
import { useRouter } from "next/navigation";
import { vals } from "@/constants/val";
import { QueryProvider } from "./QueryProvider";

const Providers: React.FC<{
  readonly children: React.ReactNode;
  resolvedVal: Partial<Awaited<ReturnType<typeof vals>>>;
}> = ({ children, resolvedVal }) => {
  const router = useRouter();
  const redirectPage = resolvedVal?.redirectPage;
  const adminSecretKey = resolvedVal?.adminSecretKey;

  useSecretHotkeys(resolvedVal?.hotkeys || "", () => {
    // Both come from env: without them the route would be /undefined?key=undefined,
    // so a partially configured deployment simply stays put.
    if (!redirectPage || !adminSecretKey) return;
    router.push(`${redirectPage}?key=${adminSecretKey}`);
  });

  return (
    <QueryProvider>
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </QueryProvider>
  );
};

export default Providers;
