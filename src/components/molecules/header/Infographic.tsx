"use client";
import Globe from "@/components/atoms/animations/Globe";
import Tooltip from "@/components/atoms/popups/Tooltip";
import { useInfographic } from "@/hooks/ui/use-infographic";
import { MapPin } from "lucide-react";
import { m } from "motion/react";

export default function Infographic() {
  const { dayName, timeLabel } = useInfographic();
  const targetWidth = "100%";
  return (
    <m.div
      layout="position"
      initial={{ width: "100%", opacity: 0 }}
      animate={{ width: targetWidth, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex justify-between items-center"
    >
      <div className="flex gap-2 items-center">
        <div>
          <h3 className="text-nowrap truncate max-w-50 text-xl font-semibold text-[var(--signal)]">
            {dayName}
          </h3>
          <p className="text-sm font-semibold text-nowrap">
            {timeLabel} GMT+7
          </p>
        </div>
      </div>
      <Tooltip
        position="bottom"
        content={
          <div className="p-4 w-100 h-100">
            <Globe />
          </div>
        }
      >
        <div className="flex gap-1 items-center justify-center cursor-pointer">
          <MapPin className="text-[var(--pink)]" size={20} />
          <span className="text-lg font-semibold">Indonesia</span>
        </div>
      </Tooltip>
    </m.div>
  );
}
