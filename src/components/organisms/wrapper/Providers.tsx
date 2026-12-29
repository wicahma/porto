"use client";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import React from "react";
import { useAdminHotkeys } from "@/hooks/ui/use-admin-hotkeys";
import { Toaster } from "react-hot-toast";
import { QueryProvider } from "./QueryProvider";

const Providers: React.FC<{
  readonly children: React.ReactNode;
}> = ({ children }) => {
  useAdminHotkeys();

  return (
    <QueryProvider>
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
          {children}
          <Toaster position="bottom-right" />
        </MotionConfig>
      </LazyMotion>
    </QueryProvider>
  );
};

export default Providers;
