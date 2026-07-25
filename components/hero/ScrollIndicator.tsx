"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
  const handleScroll = () => {
    const nextSection = document.getElementById("story");

    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.button
      whileHover={{
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.92,
      }}
      animate={{
        y: [0, 8, 0],
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
      }}
      onClick={handleScroll}
      className="group flex flex-col items-center"
    >
      {/* Mouse */}
      <div
        className="
          relative
          flex
          h-14
          w-8
          justify-center
          rounded-full
          border-2
          border-pink-400
          bg-white/70
          backdrop-blur-xl
          shadow-lg
        "
      >
        <motion.div
          animate={{
            y: [4, 18, 4],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="
            mt-2
            h-2
            w-2
            rounded-full
            bg-pink-500
          "
        />
      </div>

      {/* Arrow */}
      <motion.div
        animate={{
          y: [0, 6, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="mt-4"
      >
        <ChevronDown
          size={24}
          className="text-pink-500"
        />
      </motion.div>

      {/* Text */}
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-pink-600">
        Scroll
      </p>
    </motion.button>
  );
}