"use client";

import { motion } from "framer-motion";
import {
  House,
  Heart,
  ImageIcon,
  CalendarDays,
  MapPin,
  Mail,
  Music,
} from "lucide-react";
import { useState } from "react";

const menus = [
  {
    id: "home",
    icon: House,
    label: "Home",
  },
  {
    id: "story",
    icon: Heart,
    label: "Story",
  },
  {
    id: "couple",
    icon: ImageIcon,
    label: "Couple",
  },
  {
    id: "events",
    icon: CalendarDays,
    label: "Events",
  },
  {
    id: "venue",
    icon: MapPin,
    label: "Venue",
  },
  {
    id: "music",
    icon: Music,
    label: "Music",
  },
];

export default function BottomDock() {
  const [active, setActive] = useState("home");

  const scrollToSection = (id: string) => {
    setActive(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.4 }}
      className="fixed bottom-4 left-1/2 z-50 w-[92%] max-w-[390px] -translate-x-1/2"
    >
      <div className="rounded-[30px] border border-white/60 bg-white/70 p-2 backdrop-blur-3xl shadow-[0_15px_40px_rgba(255,120,180,.18)]">
        <div className="flex items-center justify-between">
          {menus.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.92 }}
                whileHover={{ y: -2 }}
                onClick={() => scrollToSection(item.id)}
                className="flex flex-col items-center gap-1"
              >
                <motion.div
                  layout
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 25,
                  }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-b from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-300/60"
                      : "text-pink-500"
                  }`}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </motion.div>

                <span
                  className={`text-[10px] font-medium transition-colors ${
                    isActive
                      ? "text-pink-600"
                      : "text-gray-500"
                  }`}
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