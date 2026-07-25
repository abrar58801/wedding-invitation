"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface StoryItem {
  id: number;
  title: string;
  date: string;
  description: string;
  image: string;
}

interface TimelineItemProps {
  item: StoryItem;
  last?: boolean;
}

export default function TimelineItem({
  item,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.7,
      }}
      className="relative pl-10"
    >
      {/* Timeline Heart */}
      <div
        className="
          absolute
          left-[6px]
          top-8
          z-20
          flex
          h-4
          w-4
          items-center
          justify-center
          rounded-full
          bg-pink-400
          shadow-lg
          shadow-pink-300/50
        "
      >
        <span className="text-[8px] text-white">❤</span>
      </div>

      {/* Card */}
      <div className="flex items-center justify-between gap-4">

        {/* Text */}
        <div className="flex-1">

          <h3 className="font-serif text-[22px] text-[#A53C69]">
            {item.title}
          </h3>

          <p className="mt-1 text-sm font-medium text-[#7E5B66]">
            {item.date}
          </p>

          <p className="mt-2 text-[15px] leading-7 text-[#6D5A61]">
            {item.description}
          </p>

        </div>

        {/* Image */}
        <motion.div
          whileHover={{
            scale: 1.05,
            rotate: -2,
          }}
          className="
            relative
            h-28
            w-28
            overflow-hidden
            rounded-[22px]
            border-[4px]
            border-white
            shadow-xl
            shrink-0
          "
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="112px"
            className="object-cover"
          />
        </motion.div>

      </div>
    </motion.div>
  );
}