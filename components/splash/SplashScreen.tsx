"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import FlowerCorners from "./FlowerCorners";
import FloatingPetals from "./FloatingPetals";
import BottomDock from "./BottomDock";

interface SplashScreenProps {
  onContinue: () => void;
}

export default function SplashScreen({
  onContinue,
}: SplashScreenProps) {

useEffect(() => {
    const timer = setTimeout(() => {
      onContinue();
    }, 3000);

  return () => clearTimeout(timer);
}, [onContinue]);

  return (
    <section className="mx-auto max-w-[430px] bg-white shadow-2xl relative flex min-h-screen items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/background/splash-bg.jpg"
          alt="Wedding Background"
          fill
        priority
        sizes="(max-width: 430px) 100vw, 430px"
        className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/20 to-white/35" />
      </div>

      {/* Decorative Flowers */}
      <FlowerCorners />

      {/* Floating Petals */}
      <FloatingPetals />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="relative z-20 flex w-full max-w-sm flex-col items-center text-center"
      >
        {/* Gold Frame */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mb-8 h-[350px] w-[300px]"
        >
         <Image
            src="/decor/gold-frame.png"
            alt="Frame"
            fill
            priority
            loading="eager"
            sizes="200px"
            className="object-contain"
        />

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="script text-8xl leading-none text-[#C93D75]" style={{ position: "relative", left: "-35px", top: "22px"}}>
              A
            </h2>

            <span className="my-0 text-xl text-[#E9C46A]" style={{ fontSize: "50px" }}>❤</span>

            <h2 className="script text-8xl leading-none text-[#C93D75]" style={{ position: "relative", left: "25px", top: "-10px"}}>
              D
            </h2>
          </div>
        </motion.div>

        {/* Couple Name */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
          className="script text-7xl text-[#D63E7B]"
        >
          Atif & Dolly
        </motion.h1>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .8 }}
          className="mt-4 font-serif text-lg tracking-wide text-[#5C2A45]"
        >
          18 September 2026
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1 }}
          className="my-8 h-px w-32 origin-center bg-gradient-to-r from-transparent via-[#E9C46A] to-transparent"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="script text-3xl text-[#B5537A]"
        >
          Forever Starts Here
        </motion.p>

        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-4 text-xl text-pink-500"
        >
          ❤
        </motion.span>
      </motion.div>

      {/* Bottom Navigation */}
      {/* <BottomDock /> */}
    </section>
  );
}