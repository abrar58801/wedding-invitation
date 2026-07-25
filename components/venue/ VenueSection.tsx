"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Car,
} from "lucide-react";
import { venue } from "./venueData";

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F9] via-[#FFF4F6] to-[#FFF8FA] py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />
      <div className="absolute right-0 bottom-24 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      {/* Floating Petals */}
      <div className="absolute left-5 bottom-5 text-3xl opacity-30">
        🌸
      </div>

      <div className="absolute right-5 bottom-10 text-2xl opacity-30">
        🌸
      </div>

      <div className="mx-auto max-w-md px-5">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="script text-6xl text-[#B14572]">
            Wedding Venue
          </h2>

          <p className="mt-4 text-lg leading-8 text-[#7A6A70]">
            Join us as we celebrate
            <br />
            our special day
          </p>
        </motion.div>

        {/* Map */}

        <motion.div
          initial={{ opacity: 0, scale: .96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .2 }}
          className="mt-10 overflow-hidden rounded-[28px] border border-white/70 bg-white p-2 shadow-[0_20px_45px_rgba(255,170,190,.18)]"
        >
          <iframe
            src={venue.mapEmbed}
            loading="lazy"
            className="h-64 w-full rounded-[22px]"
          />
        </motion.div>

        {/* Details */}

        <div className="mt-10 space-y-7">
          <div className="flex items-start gap-4">
            <MapPin
              size={24}
              className="mt-1 text-[#B14572]"
            />

            <div>
              <h3 className="text-3xl font-serif text-[#B14572]">
                {venue.name}
              </h3>

              <p className="mt-1 text-gray-600">
                {venue.address}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <CalendarDays
              size={22}
              className="text-[#B14572]"
            />

            <span className="text-lg text-gray-700">
              {venue.date}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Clock3
              size={22}
              className="text-[#B14572]"
            />

            <span className="text-lg text-gray-700">
              {venue.time}
            </span>
          </div>
        </div>

        {/* Button */}

        <a
          href={venue.directionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            mx-auto
            mt-12
            flex
            w-fit
            items-center
            gap-3
            rounded-full
            bg-gradient-to-r
            from-[#B14572]
            to-[#C9547F]
            px-10
            py-4
            text-lg
            font-medium
            text-white
            shadow-lg
            transition
            hover:scale-105
          "
        >
          <Car size={18} />
          Get Directions
        </a>
      </div>
    </section>
  );
}