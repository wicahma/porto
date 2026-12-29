"use client";

import { SmartImage } from "@/components/atoms/images/ImageWithFallback";
import FolderIcon from "@/assets/svg/folder";
import ProjectIcon from "@/assets/svg/project-icon";
import { STACK } from "@/constants/stack";
import { useSimpleProjectList } from "@/hooks/ui/use-simple-project-list";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import React from "react";
import ProjectPaperCard from "./ProjectPaperCard";
import ProjectDetailDialog from "./ProjectDetailDialog";

export const SimpleProjectList: React.FC = () => {
  const {
    data: { count, projects },
    state: { isLoading, isExpanded, selectedProject },
    handlers: {
      toggleExpanded,
      collapse,
      selectProject,
      closeProject,
      goToProjectArchive,
    },
  } = useSimpleProjectList();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left: What i've build */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={isExpanded}
            className="group w-full cursor-pointer text-left focus:outline-none"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ProjectIcon className="h-6 w-6 rounded-sm md:h-7 md:w-7" />
                <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-[var(--signal)] transition-colors">
                  What i've build
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                <span className="font-mono">{count} PROJECTS</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isExpanded
                      ? "rotate-180 text-[var(--project-amber)]"
                      : "text-neutral-500"
                  }`}
                />
              </div>
            </div>
          </button>

          {/* Folder trigger: keeps the original artwork and lists the four projects. */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={isExpanded}
              aria-controls={isExpanded ? "project-previews" : undefined}
              title={
                isExpanded ? "Fold records back" : "Unfold project records"
              }
              className="group block w-full max-w-[614px] cursor-pointer text-left focus:outline-none"
            >
              <FolderIcon className="aspect-[614/286] w-full drop-shadow-xl transition-transform duration-300 group-hover:-translate-y-1" />
            </button>

            <div className="flex max-w-[614px] items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {isExpanded ? "Fold back" : "Unfold projects"}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-300 ${
                  isExpanded
                    ? "rotate-180 text-[var(--project-amber)]"
                    : "text-neutral-500"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Right: What i work with */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {/* 4-petal icon */}
            <svg
              width="41"
              height="41"
              viewBox="0 0 41 41"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 shrink-0"
            >
              <path
                d="M20.5 41C9.17817 41 4.61708e-06 31.8218 5.60686e-06 20.5L20.5 20.5L20.5 41Z"
                fill="var(--petal-indigo)"
              />
              <path
                d="M3.8147e-06 -1.79217e-06C11.3218 -8.0238e-07 20.5 9.17816 20.5 20.5L2.02253e-06 20.5L3.8147e-06 -1.79217e-06Z"
                fill="var(--petal-cyan)"
              />
              <path
                d="M41 1.79217e-06C29.6782 8.0238e-07 20.5 9.17816 20.5 20.5L41 20.5L41 1.79217e-06Z"
                fill="var(--petal-amber)"
              />
              <path
                d="M20.5 41C31.8218 41 41 31.8218 41 20.5L20.5 20.5L20.5 41Z"
                fill="var(--petal-cyan)"
              />
            </svg>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              What i work with
            </h3>
          </div>

          <p className="text-sm text-neutral-400 font-normal">
            My go-to technologies for building projects.
          </p>

          {/* Tech chips: every logo links out to the project's home */}
          <div className="flex flex-wrap items-center gap-2 pt-1.5">
            {STACK.map((tech) => (
              <a
                key={tech.slug}
                href={tech.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ink-700b)] border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-xs font-medium transition-colors hover:text-white"
              >
                <SmartImage
                  src={`/stack/${tech.slug}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-3.5 w-3.5 shrink-0 object-contain"
                />
                <span>{tech.name}</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Unfolding Project Files Animation - Emerging out from folder opening */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <m.div
            key="unfolding-project-files"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2 space-y-5">
              {/* Top Bar matching Folder tab */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Featured projects
                </span>
                <button
                  type="button"
                  onClick={collapse}
                  className="text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Fold back ✕
                </button>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-12 md:col-span-7 h-56 rounded-2xl bg-neutral-900/60 border border-neutral-800 animate-pulse" />
                  <div className="col-span-12 md:col-span-5 h-56 rounded-2xl bg-neutral-900/60 border border-neutral-800 animate-pulse" />
                  <div className="col-span-12 md:col-span-5 h-56 rounded-2xl bg-neutral-900/60 border border-neutral-800 animate-pulse" />
                  <div className="col-span-12 md:col-span-7 h-56 rounded-2xl bg-neutral-900/60 border border-neutral-800 animate-pulse" />
                </div>
              ) : (
                /* Tetris / Bento Grid (Image #1 layout: 7+5 on row 1, 5+7 on row 2, equal height on all cards) */
                <div className="grid grid-cols-12 gap-5 items-stretch md:auto-rows-fr">
                  {projects.map((proj, idx) => (
                    <m.div
                      key={proj.id || idx}
                      className={
                        proj.variant === "wide"
                          ? "col-span-12 md:col-span-7 flex flex-col h-full"
                          : "col-span-12 md:col-span-5 flex flex-col h-full"
                      }
                      initial={{
                        opacity: 0,
                        y: -32,
                        scale: 0.94,
                        rotateX: 12,
                      }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, y: -20, scale: 0.96 }}
                      transition={{
                        delay: idx * 0.08,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "top center" }}
                    >
                      <ProjectPaperCard
                        project={proj}
                        variant={proj.variant}
                        tilt={proj.tilt}
                        onClick={() => selectProject(proj)}
                      />
                    </m.div>
                  ))}
                </div>
              )}

              {/* Bottom Navigation footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-800/60 text-xs font-mono text-neutral-400">
                <span>{count} total projects in database</span>
                <button
                  type="button"
                  onClick={goToProjectArchive}
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[var(--signal)] transition-colors cursor-pointer"
                >
                  <span>Explore all projects archive</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Project Detail Modal */}
      <ProjectDetailDialog
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={closeProject}
      />
    </div>
  );
};

export default SimpleProjectList;
