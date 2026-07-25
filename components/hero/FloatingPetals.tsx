"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Particle = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
};

export default function FloatingPetals() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const arr: Particle[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 8 + Math.random() * 8,
      size: 12 + Math.random() * 18,
      drift: (Math.random() - 0.5) * 120,
    }));

    setParticles(arr);
  }, []);

  return (
    <>
      {/* Floating Petals */}
      {particles.map((petal) => (
        <motion.img
          key={petal.id}
          src="/flowers/petal.png"
          alt=""
          className="pointer-events-none absolute z-10"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            top: "-40px",
          }}
          animate={{
            y: ["0vh", "120vh"],
            x: [0, petal.drift],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: petal.duration,
            delay: petal.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Sparkles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${5 + Math.random() * 90}%`,
            top: `${5 + Math.random() * 90}%`,
            width: 3,
            height: 3,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 2, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 3,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Center Glow */}
      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-pink-200/30
          blur-[140px]
        "
      />
    </>
  );
}