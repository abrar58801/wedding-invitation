"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Petal = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
  drift: number;
};

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generatedPetals: Petal[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 18 + Math.random() * 20,
      duration: 10 + Math.random() * 8,
      delay: Math.random() * 5,
      rotate: Math.random() * 360,
      drift: (Math.random() - 0.5) * 120,
    }));

    setPetals(generatedPetals);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: "-10%",
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ["0vh", "120vh"],
            x: [0, petal.drift, 0],
            rotate: [
              petal.rotate,
              petal.rotate + 180,
              petal.rotate + 360,
            ],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Image
            src="/decor/petal1.png"
            alt="Petal"
            width={64}
            height={64}
            draggable={false}
            className="select-none object-contain"
          />
        </motion.div>
      ))}
    </div>
  );
}