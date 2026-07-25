"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Person } from "./coupleData";

interface PersonCardProps {
  person: Person;
  reverse?: boolean;
}

export default function PersonCard({
  person,
  reverse = false,
}: PersonCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.35,
      }}
      transition={{
        duration: 0.8,
      }}
      className={`relative flex flex-col items-center ${
        reverse ? "mt-20" : ""
      }`}
    >
      {/* Glow */}
      <div className="absolute top-10 h-56 w-56 rounded-full bg-pink-200/30 blur-3xl" />

      {/* Portrait */}
      <motion.div
        whileHover={{
          scale: 1.04,
        }}
        transition={{
          duration: 0.3,
        }}
        className="relative z-10"
      >
        {/* Decorative Ring */}
        <div
          className="
            flex
            h-64
            w-64
            items-center
            justify-center
            rounded-full
            border-[2px]
            border-[#E9C79D]
            bg-white/70
            backdrop-blur-xl
            shadow-[0_20px_45px_rgba(255,170,190,.18)]
          "
        >
          {/* Inner Ring */}
          <div
            className="
              flex
              h-56
              w-56
              items-center
              justify-center
              rounded-full
              border
              border-[#E9C79D]
            "
          >
            <div className="relative h-48 w-48 overflow-hidden rounded-full border-[5px] border-white">
              <Image
                src={person.image}
                alt={person.name}
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Floating Hearts */}
        <Heart
          className="absolute -left-3 top-10 fill-pink-400 text-pink-400"
          size={16}
        />

        <Heart
          className="absolute -right-2 bottom-16 fill-pink-400 text-pink-400"
          size={14}
        />
      </motion.div>

      {/* Name */}
      <h2 className="script mt-8 text-[54px] text-[#B14572]">
        {person.name}
      </h2>

      {/* Role */}
      <p
        className="
          mt-1
          uppercase
          tracking-[0.35em]
          text-[12px]
          text-[#8A6670]
        "
      >
        {person.role === "Bride"
          ? "The Beautiful Bride"
          : "The Handsome Groom"}
      </p>

      {/* Divider */}
      <div className="mt-5 flex items-center gap-4">
        <div className="h-px w-14 bg-pink-200" />

        <Heart
          size={15}
          className="fill-pink-500 text-pink-500"
        />

        <div className="h-px w-14 bg-pink-200" />
      </div>

      {/* Parents */}
      <div className="mt-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9B7C84]">
          {person.role === "Bride"
            ? "Daughter Of"
            : "Son Of"}
        </p>

        <p className="mt-3 text-lg font-medium text-[#A54C73]">
          {person.parents[0]}
        </p>

        <p className="text-lg font-medium text-[#A54C73]">
          {person.parents[1]}
        </p>
      </div>

      {/* Quote */}
      <p className="mt-6 max-w-[290px] text-center text-[15px] leading-8 text-[#7C6B71] italic">
        "{person.description}"
      </p>
    </motion.div>
  );
}