"use client";

import { StaggerPull } from "@/components/atoms/animations/StaggerPull";
import { SOCIAL_LINKS } from "@/constants/socials";
import { useSocialCard } from "@/hooks/ui/use-social-card";
import { useSocials } from "@/hooks/ui/use-socials";
import type {
  SocialCardProps,
  SocialsProps,
} from "@/interface/molecules/socials";
import { cn } from "@/utils/helper/cn";
import { m } from "motion/react";
import React from "react";

function SocialCard({
  icon,
  color,
  className,
  delay = 0,
  link,
  label,
}: Readonly<SocialCardProps>) {
  const { ref, isPlain, animatedBackgroundColor } = useSocialCard(
    className,
    color,
  );

  if (isPlain) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={label}
        className={cn(
          "cursor-pointer hoverable flex items-center justify-center transition-transform hover:scale-110",
          className,
        )}
      >
        {icon}
      </a>
    );
  }

  return (
    <m.a
      ref={ref}
      initial={{ backgroundColor: color }}
      animate={{
        backgroundColor: animatedBackgroundColor,
      }}
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className={cn(
        "cursor-pointer hoverable rounded-full flex items-center justify-center flex-nowrap transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        className,
      )}
    >
      {icon}
    </m.a>
  );
}

export default function Socials({
  simpleView = false,
  orientation = "column",
}: Readonly<SocialsProps>) {
  const { isRow } = useSocials({ simpleView, orientation });

  return (
    <StaggerPull
      direction="to-top"
      staggerChildren={0.2}
      className={cn(
        simpleView
          ? "flex w-fit shrink-0"
          : "grid w-full grid-cols-3 gap-2 md:gap-3",
        simpleView && (isRow ? "flex-row items-center" : "flex-col"),
      )}
      itemClassName={simpleView ? (isRow ? "px-0.5" : "mb-3") : "min-w-0"}
    >
      {SOCIAL_LINKS.map((social) => {
        const Icon = social.icon;
        return (
          <SocialCard
            key={social.id}
            link={social.link}
            label={social.label}
            icon={<Icon className={cn(social.iconClassName)} />}
            color={social.color}
            className={cn(
              simpleView
                ? "bg-transparent p-2"
                : "w-full min-h-14 px-3 py-3",
            )}
            delay={social.delay}
          />
        );
      })}
    </StaggerPull>
  );
}
