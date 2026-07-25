"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Countdown() {
  const weddingDate = new Date("2026-09-18T00:00:00").getTime();

  const getTime = () => {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [time, setTime] = useState(getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    {
      value: String(time.days).padStart(2, "0"),
      label: "Days",
    },
    {
      value: String(time.hours).padStart(2, "0"),
      label: "Hours",
    },
    {
      value: String(time.minutes).padStart(2, "0"),
      label: "Minutes",
    },
    {
      value: String(time.seconds).padStart(2, "0"),
      label: "Seconds",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="
        w-full
        rounded-[28px]
        border
        border-white/70
        bg-white/88
        backdrop-blur-xl
        shadow-[0_15px_40px_rgba(255,120,170,0.18)]
        overflow-hidden
      "
    >
      <div className="grid grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.label}
            className="
              relative
              text-center
            "
          >
            {index !== 3 && (
              <div
                className="
                  absolute
                  right-0
                  top-1/2
                  h-16
                  -translate-y-1/2
                  border-r
                  border-pink-200
                "
              />
            )}

            <motion.h2
              key={item.value}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className="
                font-serif
                text-[34px]
                leading-none
                text-[#A43D69]
              "
            >
              {item.value}
            </motion.h2>

            <p
              className="
                mt-2
                text-[13px]
                uppercase
                tracking-[0.12em]
                text-[#6F5C66]
              "
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}