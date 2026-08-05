"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FlowerCorners() {
  return (
    <>
      {/* Top Left Flowers */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: -40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.2,
        }}
        className="absolute left-0 top-0 z-10 w-[220px] sm:w-[260px]"
      >
        {/* <Image
          src="/flowers/top-left.png"
          alt="Top Flowers"
          width={260}
          height={260}
          priority
          className="h-auto w-full object-contain select-none pointer-events-none"
        /> */}
      </motion.div>

      {/* Bottom Right Flowers */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.4,
        }}
        className="absolute bottom-0 right-0 z-10 w-[130px] sm:w-[170px]"
      >
        {/* <Image
          src="/flowers/bottom-right.png"
          alt="Bottom Flowers"
          width={180}
          height={180}
          className="h-auto w-full object-contain select-none pointer-events-none"
        /> */}
      </motion.div>

      {/* Soft Glow Behind Top Flowers */}
      <div className="absolute left-0 top-0 z-0 h-52 w-52 rounded-full bg-pink-200/30 blur-3xl" />

      {/* Soft Glow Behind Bottom Flowers */}
      <div className="absolute bottom-0 right-0 z-0 h-40 w-40 rounded-full bg-pink-300/20 blur-3xl" />
    </>
  );
}