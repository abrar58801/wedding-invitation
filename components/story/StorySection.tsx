"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import TimelineItem from "./TimelineItem";
import { storyData } from "./storyData";

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8FB] via-[#FFF4F7] to-[#FFF0F4]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffdbe7_0%,transparent_65%)] opacity-70" />

      {/* Floating Lights */}
      {[...Array(10)].map((_, i) => (
        <motion.span
          key={i}
          animate={{
            opacity: [0.3, 1, 0.3],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2 + i * 0.2,
            repeat: Infinity,
          }}
          className="absolute h-1.5 w-1.5 rounded-full bg-pink-200"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${5 + Math.random() * 90}%`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-[430px] px-6 pt-14 pb-36">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >
          <h2 className="script text-[54px] text-[#B14572]">
            Our Story
          </h2>

          <div className="mt-2 text-pink-500 text-xl">
            ❤
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-12">

          {/* Vertical Line */}
          <div
            className="
              absolute
              left-[14px]
              top-2
              bottom-6
              w-[2px]
              rounded-full
              bg-gradient-to-b
              from-pink-300
              via-pink-400
              to-pink-300
            "
          />

          <div className="space-y-10">
            {storyData.map((item, index) => (
              <TimelineItem
                key={item.id}
                item={item}
                last={index === storyData.length - 1}
              />
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Flowers */}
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