"use client";

import { useEffect, useState } from "react";

export function useInfographic() {
  const [currentTime, setCurrentTime] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  const dayName =
    currentTime?.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "Asia/Jakarta",
    }) || "Is this windows?";
  const timeLabel =
    currentTime?.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Jakarta",
    }) || "00:00:00 AM";

  return { dayName, timeLabel };
}
