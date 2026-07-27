"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Music2 } from "lucide-react";

import { music, playlist } from "./musicData";
import { useMusic } from "./MusicContext";
import VinylPlayer from "./VinylPlayer";

export default function MusicSection() {
  const {
    currentSong,
    changeSong,
  } = useMusic();

  const song = playlist[currentSong];

  return (
    <section
      id="music"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8FB] via-[#FFF4F7] to-[#FFF0F4]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffdbe7_0%,transparent_70%)] opacity-80" />

      {/* Floating Lights */}
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          animate={{
            opacity: [0.3, 1, 0.3],
            y: [0, -12, 0],
          }}
          transition={{
            duration: 2 + i * 0.25,
            repeat: Infinity,
          }}
          className="absolute h-2 w-2 rounded-full bg-pink-200"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-[430px] px-6 py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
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

          {/* Event Badge */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-700 shadow-sm">
            <Music2 size={16} />
            {song.event}
          </div>

          <h3 className="mt-5 text-3xl font-bold text-[#B14572]">
            {song.title}
          </h3>

          <p className="mt-2 text-[#7A6B71]">
            {song.artist}
          </p>

          {/* Event Image */}
          {/* <motion.div
            key={song.id}
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.5,
            }}
            className="mx-auto mt-8"
          >
            <Image
              src={song.cover}
              alt={song.event}
              width={220}
              height={220}
              className="mx-auto rounded-3xl shadow-xl"
            />
          </motion.div> */}
        </motion.div>

        {/* Vinyl Player */}
        <div className="mt-12">
          <VinylPlayer />
        </div>

        {/* Playlist */}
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
            duration: 0.7,
            delay: 0.2,
          }}
          className="mt-12"
        >
          {/* <h4 className="mb-5 text-center text-lg font-semibold text-[#B14572]">
            Wedding Playlist
          </h4>

          <div className="flex flex-wrap justify-center gap-3">
            {playlist.map((item, index) => (
              <button
                key={item.id}
                onClick={() => changeSong(index)}
                className={`rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  currentSong === index
                    ? "scale-105 bg-pink-500 text-white shadow-lg"
                    : "bg-white text-[#B14572] shadow hover:-translate-y-1 hover:bg-pink-50"
                }`}
              >
                {item.event}
              </button>
            ))}
          </div> */}
        </motion.div>
      </div>

      {/* Bottom Decoration */}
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