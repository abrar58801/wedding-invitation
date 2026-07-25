"use client";

import { motion } from "framer-motion";

export default function HeroHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      className="pt-12 px-6 text-center"
    >
      {/* Wedding Invitation */}
      <p
        className="
          text-[11px]
          uppercase
          tracking-[0.55em]
          text-[#6F5A66]
        "
      >
        WEDDING INVITATION
      </p>

      {/* Couple Names */}
      <div className="mt-3 flex flex-row justify-center gap-5">
        <h1
          className="
            script
            text-[72px]
            leading-[0.85]
            text-[#B54674]
          "
        >
          Atif
        </h1>

        <div
          className="
            mt-2
            text-[40px]
            text-[#B54674]
            script
          "
        >
          &
        </div>

        <h1
          className="
            mt-2
            script
            text-[72px]
            leading-[0.85]
            text-[#B54674]
          "
        >
          Dolly
        </h1>
      </div>

      {/* Decorative Divider */}
      <div className="mt-2 flex items-center justify-center gap-3">
        <div className="h-px w-10 bg-[#C07A95]" />

        <span className="text-pink-500 text-lg">
          ❤
        </span>

        <div className="h-px w-10 bg-[#C07A95]" />
      </div>

      {/* Subtitle */}
      <p
        className="
          mt-4
          text-[12px]
          uppercase
          tracking-[0.35em]
          text-[#6E5A67]
        "
      >
        WE'RE GETTING MARRIED
      </p>
    </motion.div>
  );
}