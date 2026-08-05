"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FloralFrame() {
  return (
    <>
      {/* ================= Top Left ================= */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: -40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-0 left-0 z-30"
      >
        <Image
          src="/flowers/top-left.png"
          alt=""
          width={190}
          height={190}
          priority
          className="pointer-events-none select-none"
        />
      </motion.div>

      {/* ================= Top Right ================= */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: -40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-0 right-0 z-30"
      >
        <Image
          src="/flowers/top-right.png"
          alt=""
          width={190}
          height={190}
          priority
          className="pointer-events-none select-none"
        />
      </motion.div>

      {/* ================= Bottom Left ================= */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute bottom-0 left-0 z-30"
      >
        <Image
          src="/flowers/bottom-left.png"
          alt=""
          width={180}
          height={180}
          className="pointer-events-none select-none"
        />
      </motion.div>

      {/* ================= Bottom Right ================= */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute bottom-0 right-0 z-30"
      >
        {/* <Image
          src="/flowers/bottom-right.png"
          alt=""
          width={180}
          height={180}
          className="pointer-events-none select-none"
        /> */}
      </motion.div>

      {/* ================= Top Glow ================= */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          h-72
          w-72
          rounded-full
          bg-pink-200/40
          blur-[120px]
        "
      />

      {/* ================= Bottom Glow ================= */}
      <div
        className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2
          h-72
          w-72
          rounded-full
          bg-pink-100/50
          blur-[130px]
        "
      />
    </>
  );
}