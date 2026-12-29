"use client";
import { GlobCursor } from "@/components/atoms/animations/GlobCursor";
import LegoBackground from "@/components/background/LegoBackground";
import { useMainLayout } from "@/hooks/ui/use-main-layout";
import { ILayoutProps } from "@/interface/app/layout";
import NextTopLoader from "nextjs-toploader";
import React from "react";

/**
 * Public shell. One composition is rendered for every public route; the old
 * animated/simple mode switch is gone, so the shell only owns chrome, scroll
 * behaviour, and the shared gutters.
 */
const Layout: React.FC<ILayoutProps> = ({ children }) => {
  const { scrollRef, showBackground, contentClassName } = useMainLayout();

  return (
    <main className="relative isolate max-w-screen overflow-hidden">
      {showBackground && <LegoBackground contentRef={scrollRef} />}
      <NextTopLoader height={1} color="var(--ink-500)" />
      <GlobCursor />
      <div id="data" className={contentClassName}>
        <div
          id="core-animation-component"
          ref={scrollRef}
          className="max-w-270 mx-auto h-full px-4 sm:px-6 xl:px-0"
        >
          {children}
        </div>
      </div>
    </main>
  );
};

export default Layout;
