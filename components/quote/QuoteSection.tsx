"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { quote } from "./quoteData";

export default function QuoteSection() {
  return (
    <section
      id="quote"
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

      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-[430px] flex-col items-center justify-center px-6 py-24 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="script text-[56px] text-[#B14572]">
            A Love Quote
          </h2>

          <div className="mt-3 text-xl text-pink-500">
            ❤
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-14"
        >
          <Quote
            size={50}
            strokeWidth={1.3}
            className="mx-auto text-[#B14572]"
          />

          <p className="script mx-auto mt-8 max-w-[300px] text-[42px] leading-[1.45] text-[#B14572]">
            {quote.text}
          </p>

          <p className="mt-8 text-xl text-[#7A6B71]">
            — {quote.author}
          </p>
        </motion.div>

        {/* Decorative Heart */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
          }}
          className="mt-16"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/70 shadow-[0_20px_40px_rgba(255,170,190,.18)] backdrop-blur">
            <span className="text-5xl text-[#B14572]">❤</span>
          </div>
        </motion.div>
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