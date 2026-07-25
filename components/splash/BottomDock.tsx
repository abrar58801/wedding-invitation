"use client";

import { motion } from "framer-motion";
import {
  House,
  Heart,
  ImageIcon,
  CalendarDays,
  MapPin,
  Mail,
} from "lucide-react";

const menus = [
  {
    icon: House,
    label: "Home",
    active: true,
  },
  {
    icon: Heart,
    label: "Story",
  },
  {
    icon: ImageIcon,
    label: "Gallery",
  },
  {
    icon: CalendarDays,
    label: "Events",
  },
  {
    icon: MapPin,
    label: "Venue",
  },
  {
    icon: Mail,
    label: "RSVP",
  },
];

export default function BottomDock() {
  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 1,
        delay: 1.4,
      }}
      className="absolute bottom-6 left-1/2 z-30 w-[92%] max-w-sm -translate-x-1/2"
    >
      <div
        className="
        rounded-[32px]
        border border-white/60
        bg-white/70
        px-3
        py-3
        shadow-[0_15px_40px_rgba(255,120,180,.18)]
        backdrop-blur-3xl
      "
      >
        <div className="flex items-center justify-between" style={{ padding: "5px 10px" }}>
          {menus.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.button
                key={index}
                whileTap={{ scale: 0.92 }}
                whileHover={{ y: -2 }}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    item.active
                      ? "bg-gradient-to-b from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-300/60"
                      : "text-pink-500"
                  }
                `}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>

                <span
                  className={`
                  text-[10px]
                  font-medium
                  ${
                    item.active
                      ? "text-pink-600"
                      : "text-gray-500"
                  }
                `}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}