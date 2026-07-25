"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock3 } from "lucide-react";
import { Event } from "./eventsData";

interface Props {
  event: Event;
  index: number;
}

export default function EventCard({ event, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
      }}
      whileHover={{
        scale: 1.02,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[26px]
        border
        border-[#F7DFE5]
        bg-white/70
        p-3
        shadow-[0_10px_25px_rgba(232,163,185,.18)]
        backdrop-blur-xl
      "
    >
      {/* Soft Glow */}

      <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-pink-100/20" />

      <div className="relative flex items-center gap-4">
        {/* Image */}

        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-pink-50">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        </div>

        {/* Content */}

        <div className="flex flex-1 flex-col justify-center">
          <h3 className="font-serif text-[28px] leading-none text-[#B34E74]">
            {event.title}
          </h3>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-[15px] text-[#7C6B71]">
              {event.date}
            </span>

            <div className="flex items-center gap-1 text-[#7C6B71]">
              <Clock3 size={14} />

              <span className="text-[14px]">
                {event.time}
              </span>
            </div>
          </div>

          <div className="mt-2 text-[14px] text-[#8A7A80]">
            Decor:
            <span className="ml-1 font-medium text-[#B34E74]">
              {event.decor}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}