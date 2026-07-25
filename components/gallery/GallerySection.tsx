"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import GalleryCard from "./GalleryCard";
import { galleryData } from "./galleryData";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF7F8] via-[#FFF3F6] to-[#FFF9FB] py-24"
    >
      <div className="absolute left-0 top-32 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />

      <div className="absolute right-0 bottom-32 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="text-center"
        >
          <p className="tracking-[0.35em] uppercase text-[#C48B9F]">
            Our Memories
          </p>

          <h2 className="script mt-4 text-6xl text-[#B14572]">
            Gallery
          </h2>

          <div className="mt-5 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-pink-200" />

            <Heart
              size={18}
              className="fill-pink-500 text-pink-500"
            />

            <div className="h-px w-16 bg-pink-200" />
          </div>

          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
            Every picture holds a memory, every smile tells our story,
            and every moment brings us closer to forever.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3">
          {galleryData.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}