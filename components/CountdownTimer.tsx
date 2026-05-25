"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Set launch date to 60 days in the future
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 45); // 45 days from now
    targetDate.setHours(12, 0, 0, 0);

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false,
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    // Return placeholder markup to prevent layout shift before hydration
    return (
      <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 my-6">
        {[ "Days", "Hours", "Min", "Sec" ].map((unit) => (
          <div
            key={unit}
            className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 rounded-2xl glass-panel flex flex-col items-center justify-center opacity-40"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-sans">00</span>
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-white/50 mt-1">
              {unit}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 my-6">
      {timeUnits.map((unit) => (
        <div
          key={unit.label}
          className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 rounded-2xl glass-panel flex flex-col items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105"
        >
          <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-sans text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]">
            {unit.value.toString().padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-brand-orange mt-1">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
