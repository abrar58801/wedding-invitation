"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import EventCard from "./EventCard";
import { events } from "./eventsData";

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF7F8] via-[#FFF2F5] to-[#FFF8FA] py-24"
    >
      {/* Background Glow */}
      <div className="absolute -left-24 top-32 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

      <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      {/* Floating Dots */}
      <div className="absolute left-16 top-40 h-3 w-3 rounded-full bg-pink-300/60 blur-sm" />
      <div className="absolute right-12 top-64 h-2 w-2 rounded-full bg-yellow-200 blur-sm" />
      <div className="absolute bottom-40 left-8 h-4 w-4 rounded-full bg-pink-200 blur-sm" />

      <div className="mx-auto max-w-xl px-5">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="script text-5xl text-[#B14572] md:text-6xl">
            Wedding Events
          </h2>

          <p className="mt-3 text-lg text-[#7C6B71]">
            Join us to celebrate
          </p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-pink-200" />

            <Heart
              size={18}
              className="fill-pink-500 text-pink-500"
            />

            <div className="h-px w-16 bg-pink-200" />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 space-y-6">
          {events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
          }}
          className="mt-20 flex justify-center"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-14 bg-pink-200" />

            <Heart
              size={16}
              className="fill-pink-400 text-pink-400"
            />

            <div className="h-px w-14 bg-pink-200" />
          </div>
        </motion.div>
      </div>
      
    </section>
    
  );
}