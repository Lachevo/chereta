"use client";

import { useState, useEffect } from "react";
import { getTimeRemaining } from "@/lib/utils";

interface CountdownTimerProps {
  endTime: string;
  size?: "sm" | "md" | "lg";
}

export default function CountdownTimer({ endTime, size = "md" }: CountdownTimerProps) {
  const [time, setTime] = useState(getTimeRemaining(endTime));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(endTime));
    }, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  if (time.expired) {
    return <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">Ended</span>;
  }

  if (size === "sm") {
    return (
      <span className="text-[10px] font-medium tracking-wide uppercase">
        {time.days > 0 ? `${time.days}d ${time.hours}h` : time.hours > 0 ? `${time.hours}h ${time.minutes}m` : `${time.minutes}m ${time.seconds}s`} left
      </span>
    );
  }

  if (size === "lg") {
    return (
      <div className="flex gap-2">
        {[
          { value: time.days, label: "d" },
          { value: time.hours, label: "h" },
          { value: time.minutes, label: "m" },
          { value: time.seconds, label: "s" },
        ].map((unit) => (
          <div key={unit.label} className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold tabular-nums">{String(unit.value).padStart(2, "0")}</span>
            <span className="text-sm font-medium text-text-muted">{unit.label}</span>
          </div>
        ))}
      </div>
    );
  }

  // md size
  return (
    <span className="text-sm font-medium tabular-nums">
      {time.days > 0 && <span>{time.days}d </span>}
      {String(time.hours).padStart(2, "0")}:{String(time.minutes).padStart(2, "0")}:{String(time.seconds).padStart(2, "0")}
    </span>
  );
}
