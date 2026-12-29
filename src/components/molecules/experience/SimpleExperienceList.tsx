"use client";

import Sun from "@/assets/svg/sun";
import { SmartImage } from "@/components/atoms/images/ImageWithFallback";
import { useSimpleExperienceList } from "@/hooks/ui/use-simple-experience-list";
import type { SimpleExperienceListProps } from "@/interface/molecules/experience-list";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { m } from "motion/react";
import Link from "next/link";
import React from "react";

export const SimpleExperienceList: React.FC<SimpleExperienceListProps> = ({
  autoSlide = false,
  autoSlideInterval = 4000,
  pauseOnHover = true,
  showArrows = true,
  showIndicators = true,
}) => {
  const {
    data: {
      cards,
      indicators,
      showArrows: arrowsVisible,
      showIndicators: indicatorsVisible,
    },
    handlers: {
      handleMouseEnter,
      handleMouseLeave,
      handlePrevClick,
      handleNextClick,
      handleCardClick,
      handleIndicatorClick,
    },
  } = useSimpleExperienceList({
    autoSlide,
    autoSlideInterval,
    pauseOnHover,
    showArrows,
    showIndicators,
  });

  return (
    <div
      className="space-y-6 flex flex-col items-center w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Header */}
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sun className="h-6 w-6 shrink-0 text-[var(--caution)] md:h-7 md:w-7" />
          <h3 className="text-2xl font-bold text-white tracking-tight transition-colors md:text-3xl">
            Experience
          </h3>
          <Sun className="h-6 w-6 shrink-0 text-[var(--caution)] md:h-7 md:w-7" />
        </div>
        <Link
          href="/experience"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 transition-colors hover:text-[var(--signal)]"
        >
          <span>All experience</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Carousel Container with Left & Right Arrows */}
      <div className="relative w-full flex items-center justify-center select-none py-1">
        {/* Left Arrow Button */}
        {arrowsVisible && (
          <button
            type="button"
            onClick={handlePrevClick}
            aria-label="Previous experience"
            className="absolute left-1 sm:left-4 md:left-8 lg:left-12 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--ink-690)]/90 hover:bg-[var(--ink-610)] border border-neutral-700/60 hover:border-neutral-500 flex items-center justify-center text-neutral-300 hover:text-white transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Physical 3D Sliding Cards Carousel Track (Compact Height) */}
        <div className="relative w-full h-[210px] sm:h-[225px] md:h-[235px] flex items-center justify-center py-2 overflow-hidden">
          {/*<div />*/}
          {cards.map((card, index) => (
            <m.div
              key={card.id}
              initial={false}
              animate={card.motion}
              transition={{
                duration: 0.55,
                ease: [0.32, 0.72, 0, 1],
              }}
              style={{
                ...card.size,
                pointerEvents: card.pointerEvents,
              }}
              className="absolute cursor-pointer overflow-hidden rounded-2xl border border-orange-950/50 bg-[#1a130b] p-4 sm:p-5 flex flex-col justify-between"
              onClick={() => handleCardClick(index)}
            >
              {/* Company artwork: the stored logo bleeds out of the top-right corner, photos stay a soft wash */}
              {card.logo && card.isCenter ? (
                <div className="pointer-events-none absolute -top-6 -right-6 h-32 w-32 sm:h-40 sm:w-40">
                  <SmartImage
                    src={card.logo}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-contain opacity-40 sm:opacity-45"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-[var(--line)]/50 to-[var(--line)]" />
                </div>
              ) : (
                <div className="absolute top-0 right-0 w-28 h-28 sm:w-36 sm:h-36 overflow-hidden pointer-events-none rounded-tr-2xl md:rounded-tr-3xl rounded-bl-3xl">
                  <SmartImage
                    src={card.image}
                    alt={card.company}
                    className="w-full h-full object-cover opacity-15 sm:opacity-20 filter contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-[var(--line)]/40 to-[var(--line)]" />
                </div>
              )}

              <div className="relative z-10 flex h-full w-full flex-col justify-between">
                {/* Top row: Company & Period Badge */}
                <div
                  className={`flex items-center gap-2 ${
                    card.isRight ? "justify-end" : "justify-between"
                  }`}
                >
                  <div
                    className={`flex items-center gap-1.5 min-w-0 ${
                      card.isRight ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="truncate font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--signal)] sm:text-xs">
                      {card.company}
                    </span>
                    {card.location && (
                      <span className="text-[11px] text-neutral-400 hidden sm:inline-block">
                        • {card.location}
                      </span>
                    )}
                  </div>

                  {card.rolesLabel && (
                    <span className="shrink-0 rounded-full bg-[var(--signal)]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[var(--signal)]">
                      {card.rolesLabel}
                    </span>
                  )}
                </div>

                {/* Middle: Role & Description (Compact spacing) */}
                <div
                  className={`mt-1.5 mb-1 transition-opacity duration-300 ${card.isCenter ? "opacity-100" : "opacity-50"} ${card.isRight ? "text-right" : "text-left"}`}
                >
                  <h3 className="truncate text-sm font-black tracking-tight text-white sm:text-base md:text-lg lg:text-xl">
                    {card.role}
                  </h3>
                  <span className="mt-0.5 block font-mono text-[10px] sm:text-xs text-neutral-400 transition-opacity duration-300">
                    {card.period}
                  </span>
                  {card.description && (
                    <p
                      className={`text-[11px] sm:text-xs text-neutral-300 font-normal line-clamp-2 mt-0.5 leading-snug transition-opacity duration-300 ${
                        card.isCenter ? "opacity-100" : "opacity-50"
                      }`}
                    >
                      {card.description}
                    </p>
                  )}
                </div>

                {/* Bottom row: Compact Tech Stack tags */}
                <div
                  className={`mt-1 flex items-center gap-1.5 overflow-hidden transition-opacity duration-300 ${
                    card.isCenter
                      ? "opacity-100 flex-wrap max-h-6"
                      : card.isRight
                        ? "opacity-80 justify-end"
                        : "opacity-80 justify-start"
                  }`}
                >
                  {card.visibleTags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="border border-[var(--line)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </div>

        {/* Right Arrow Button */}
        {arrowsVisible && (
          <button
            type="button"
            onClick={handleNextClick}
            aria-label="Next experience"
            className="absolute right-1 sm:right-4 md:right-8 lg:right-12 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--ink-690)]/90 hover:bg-[var(--ink-610)] border border-neutral-700/60 hover:border-neutral-500 flex items-center justify-center text-neutral-300 hover:text-white transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </div>

      {/* Pagination / Slide Indicators */}
      {indicatorsVisible && (
        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          {indicators.map((indicator) => (
            <button
              key={indicator.id}
              type="button"
              onClick={() => handleIndicatorClick(indicator.index)}
              aria-label={`Go to slide ${indicator.index + 1}`}
              aria-current={indicator.isActive ? "true" : undefined}
              className="group relative flex h-6 w-6 cursor-pointer items-center justify-center"
            >
              <span
                className={`block h-1.5 transition-all duration-300 ${
                  indicator.isActive
                    ? "w-5 bg-[var(--signal)]"
                    : "w-1.5 bg-neutral-700 group-hover:bg-neutral-500"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Subtitle */}
      <p className="text-xs md:text-sm text-neutral-400 font-medium text-center">
        with 2 years of work experience
      </p>
    </div>
  );
};

export default SimpleExperienceList;
