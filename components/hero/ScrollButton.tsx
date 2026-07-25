"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollButton() {
  const scrollNext = () => {
    const section = document.getElementById("story");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.button
      onClick={scrollNext}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      animate={{
        y: [0, 8, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.8,
        ease: "easeInOut",
      }}
      className="group relative"
    >
      {/* Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.15, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="
          absolute
          inset-0
          rounded-full
          bg-pink-300
          blur-xl
        "
      />

      {/* Button */}
      <div
        className="
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          border
          border-white/70
          bg-white/80
          backdrop-blur-xl
          shadow-[0_8px_25px_rgba(255,120,170,.25)]
        "
      >
        <div className="flex flex-col -space-y-3">
          <ChevronDown
            size={20}
            className="text-pink-500"
          />

          <ChevronDown
            size={20}
            className="text-pink-500"
          />
        </div>
      </div>
    </motion.button>
  );
}