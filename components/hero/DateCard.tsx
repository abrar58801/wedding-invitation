"use client";

import { motion } from "framer-motion";

export default function DateCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: 0.6,
        duration: 0.8,
      }}
      className="flex justify-center"
    >
      <div className="relative">

        {/* Outer stitched card */}
        <div
          className="
          "
        >
          {/* Day */}
          <h2
            className="
              text-center
              font-serif
              text-[72px]
              leading-none
              text-[#A23D69]
            "
          >
            18
          </h2>

          {/* Month Ribbon */}
          <div className="mt-3 flex justify-center">
            <div
            >
              <p
                className="
                  text-[14px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#6D565F]
                "
              >
                SEPTEMBER 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}