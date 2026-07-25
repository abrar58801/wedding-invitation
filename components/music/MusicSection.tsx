"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart } from "lucide-react";

import { music } from "./musicData";
import VinylPlayer from "./VinylPlayer";

export default function MusicSection() {
  return (
    <section
      id="music"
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

      <div className="relative z-10 mx-auto max-w-[430px] px-6 py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="script text-[54px] text-[#B14572]">
            {music.title}
          </h2>

          <Heart
            size={16}
            className="mx-auto mt-4 fill-[#C94F7B] text-[#C94F7B]"
          />

          <p className="mt-6 text-sm uppercase tracking-[6px] text-[#B14572]/70">
            {music.nowPlaying}
          </p>

          <h3 className="mt-4 text-3xl font-semibold text-[#B14572]">
            {music.song}
          </h3>

          <p className="mt-2 text-[#7A6B71]">
            {music.artist}
          </p>
        </motion.div>

        {/* Vinyl Player */}
        <div className="mt-12">
          <VinylPlayer />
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