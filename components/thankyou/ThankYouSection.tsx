"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

export default function ThankYouSection() {
  return (
    <section
      id="thankyou"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F9] via-[#FFF4F6] to-[#FFF8FA] py-24"
    >
      {/* Glow */}

      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />

      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      {/* Floating Lights */}

      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute left-10 top-24 h-2 w-2 rounded-full bg-white shadow-[0_0_20px_10px_rgba(255,255,255,.8)]"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="absolute right-10 top-44 h-3 w-3 rounded-full bg-pink-200 shadow-[0_0_20px_12px_rgba(255,210,220,.8)]"
      />

      {/* Petals */}

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute left-3 bottom-10"
      >
        <Image
          src="/decor/petal1.png"
          alt=""
          width={34}
          height={34}
        />
      </motion.div>

      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
        }}
        className="absolute right-4 top-52"
      >
        <Image
          src="/decor/petal2.png"
          alt=""
          width={28}
          height={28}
        />
      </motion.div>

      <div className="mx-auto max-w-md px-6 text-center">
        {/* Title */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >
          <h2 className="script text-[70px] leading-none text-[#B14572]">
            Thank You
          </h2>

          <Heart
            size={14}
            className="mx-auto mt-3 fill-[#C54E7C] text-[#C54E7C]"
          />

          <p className="mx-auto mt-5 max-w-[260px] text-lg leading-8 text-[#7D6D73]">
            Your presence will make our day
            even more special.
          </p>
        </motion.div>

        {/* Wreath */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="relative mx-auto mt-10 h-[320px] w-[320px]"
        >
          <Image
            src="/thankyou/wreath.png"
            alt="Wedding Wreath"
            fill
            className="object-contain"
          />
        </motion.div>

        {/* Remove this if your wreath image already contains the date */}
        {/* 
        <p className="mt-2 text-[22px] text-[#B14572]">
          18 September 2026
        </p>
        */}

        {/* Social */}

        <div className="relative z-50 mt-6 flex justify-center gap-5">
  <motion.a
    whileHover={{ y: -5, scale: 1.1 }}
    href="https://www.instagram.com/coder_atif?igsh=MTdqOGM2MzE1a2Q5aA%3D%3D&utm_source=qr"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-400 text-white shadow-lg cursor-pointer"
  >
    <FaInstagram size={18} />
  </motion.a>

  <motion.a
    whileHover={{ y: -5, scale: 1.1 }}
    href="https://www.facebook.com/share/1KSeedmFpu/?mibextid=wwXIfr"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-lg cursor-pointer"
  >
    <FaFacebookF size={18} />
  </motion.a>

  <motion.a
    whileHover={{ y: -5, scale: 1.1 }}
    href="https://wa.me/917488047445?text=Hi%20Congratulations%20on%20your%20wedding!%20💐"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg cursor-pointer"
  >
    <FaWhatsapp size={18} />
  </motion.a>
</div>

        {/* Footer */}

        <p className="mt-10 mb-10 text-sm text-[#8C7C82]">
          Made with{" "}
          <Heart
            size={14}
            className="inline fill-red-500 text-red-500"
          />
          {" "}By Atif
        </p>
      </div>
    </section>
  );
}