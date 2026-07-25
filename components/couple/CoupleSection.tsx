"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import PersonCard from "./PersonCard";
import { coupleData } from "./coupleData";

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-[#FFF0F5]
        via-[#FFF7FA]
        to-[#FFFDFE]
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffd7e5_0%,transparent_65%)] opacity-70" />

      {/* Floating Lights */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [0, -12, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + i * 0.3,
          }}
          className="absolute h-2 w-2 rounded-full bg-pink-200"
          style={{
            left: `${5 + Math.random() * 90}%`,
            top: `${5 + Math.random() * 90}%`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-[430px] px-5 pt-20 pb-40">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .8,
          }}
          className="text-center"
        >
          <h2 className="script text-[58px] text-[#B14572]">
            The Couple
          </h2>

          <div className="mt-3 flex justify-center items-center gap-3">
            <div className="h-px w-12 bg-pink-300" />

            <span className="text-pink-500 text-xl">
              ❤
            </span>

            <div className="h-px w-12 bg-pink-300" />
          </div>

          <p
            className="
              mt-5
              uppercase
              tracking-[0.3em]
              text-[12px]
              text-[#86636F]
            "
          >
            Two Hearts • One Journey • Forever
          </p>
        </motion.div>

        {/* Bride */}
        <div className="mt-14">
          <PersonCard
            person={coupleData[0]}
          />
        </div>

        {/* Decorative Divider */}
        <div className="my-14 flex items-center justify-center">
          <div className="h-px flex-1 bg-pink-200" />

          <div className="mx-5 rounded-full bg-pink-100 p-3 shadow-lg">
            ❤️
          </div>

          <div className="h-px flex-1 bg-pink-200" />
        </div>

        {/* Groom */}
        <PersonCard
          person={coupleData[1]}
          reverse
        />

      </div>

      {/* Bottom Floral Decoration */}
      <Image
        src="/decor/bottom-flowers.png"
        alt=""
        width={430}
        height={180}
        className="pointer-events-none absolute bottom-0 left-0 w-full"
      />
    </section>
  );
}