"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GalleryItem } from "./galleryData";

interface Props {
  item: GalleryItem;
  index: number;
}

export default function GalleryCard({
  item,
  index,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: .6,
        delay: index * .1,
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="group relative overflow-hidden rounded-[28px]"
    >
      <div className="relative aspect-[4/5]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute bottom-5 left-5">
          <h3 className="script text-4xl text-white">
            {item.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}