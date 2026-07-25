"use client";

import { motion } from "framer-motion";
import RSVPForm from "./RSVPForm";

export default function RSVPSection() {
  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F9] via-[#FFF3F6] to-[#FFF9FB] py-24"
    >
      {/* Background Glow */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />
      <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      {/* Floating Petals */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute left-5 top-32 text-3xl opacity-30"
      >
        🌸
      </motion.div>

      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute right-6 top-52 text-2xl opacity-30"
      >
        🌸
      </motion.div>

      <motion.div
        animate={{
          y: [0, -18, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="absolute right-10 bottom-20 text-3xl opacity-30"
      >
        🌸
      </motion.div>

      <div className="mx-auto max-w-md px-5">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="script text-6xl text-[#B14572]">
            RSVP
          </h2>

          <p className="mt-5 text-lg leading-8 text-[#75666D]">
            We can't wait to celebrate
            <br />
            with you.
          </p>
        </motion.div>

        {/* Form */}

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
            delay: .2,
            duration: .7,
          }}
          className="mt-12"
        >
          <RSVPForm />
        </motion.div>
      </div>
    </section>
  );
}