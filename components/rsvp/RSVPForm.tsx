"use client";

import { useState } from "react";
import { Send, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function RSVPForm() {
  const [guests, setGuests] = useState(2);
  const [attendance, setAttendance] = useState("accept");

  return (
    <form className="space-y-6">
      {/* Full Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#6F5B61]">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Your full name"
          className="
            h-14
            w-full
            rounded-2xl
            border
            border-white
            bg-white/70
            px-5
            text-[#6A5960]
            shadow-[0_10px_25px_rgba(255,170,190,.15)]
            outline-none
            backdrop-blur
            transition
            focus:border-pink-300
          "
        />
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#6F5B61]">
          Phone Number
        </label>

        <input
          type="tel"
          placeholder="Your phone number"
          className="
            h-14
            w-full
            rounded-2xl
            border
            border-white
            bg-white/70
            px-5
            text-[#6A5960]
            shadow-[0_10px_25px_rgba(255,170,190,.15)]
            outline-none
          "
        />
      </div>

      {/* Guests */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#6F5B61]">
          Number of Guests
        </label>

        <div
          className="
            flex
            h-14
            overflow-hidden
            rounded-2xl
            border
            border-white
            bg-white/70
            shadow-[0_10px_25px_rgba(255,170,190,.15)]
          "
        >
          <button
            type="button"
            onClick={() =>
              setGuests((g) => Math.max(1, g - 1))
            }
            className="flex w-16 items-center justify-center border-r text-[#B14572]"
          >
            <Minus size={18} />
          </button>

          <div className="flex flex-1 items-center justify-center text-xl font-semibold text-[#B14572]">
            {guests}
          </div>

          <button
            type="button"
            onClick={() => setGuests((g) => g + 1)}
            className="flex w-16 items-center justify-center border-l text-[#B14572]"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#6F5B61]">
          Message (Optional)
        </label>

        <textarea
          rows={4}
          placeholder="Your wishes for the couple..."
          className="
            w-full
            rounded-2xl
            border
            border-white
            bg-white/70
            p-5
            shadow-[0_10px_25px_rgba(255,170,190,.15)]
            outline-none
            resize-none
          "
        />
      </div>

      {/* Attendance */}
      <div>
        <label className="mb-4 block text-sm font-medium text-[#6F5B61]">
          Will you attend?
        </label>

        <div className="space-y-3">
          <motion.label
            whileTap={{ scale: .98 }}
            className="
              flex
              cursor-pointer
              items-center
              gap-3
              rounded-2xl
              border
              border-white
              bg-white/70
              p-4
              shadow-[0_10px_20px_rgba(255,170,190,.12)]
            "
          >
            <input
              type="radio"
              checked={attendance === "accept"}
              onChange={() => setAttendance("accept")}
              className="h-5 w-5 accent-[#B14572]"
            />

            <span className="font-medium text-[#B14572]">
              Joyfully Accept
            </span>
          </motion.label>

          <motion.label
            whileTap={{ scale: .98 }}
            className="
              flex
              cursor-pointer
              items-center
              gap-3
              rounded-2xl
              border
              border-white
              bg-white/70
              p-4
              shadow-[0_10px_20px_rgba(255,170,190,.12)]
            "
          >
            <input
              type="radio"
              checked={attendance === "decline"}
              onChange={() => setAttendance("decline")}
              className="h-5 w-5 accent-[#B14572]"
            />

            <span className="font-medium text-[#7A6A70]">
              Regretfully Decline
            </span>
          </motion.label>
        </div>
      </div>

      {/* Button */}
      <motion.button
        whileHover={{
          scale: 1.03,
        }}
        whileTap={{
          scale: .97,
        }}
        type="submit"
        className="
          flex
          h-16
          w-full
          items-center
          justify-center
          gap-3
          rounded-full
          bg-gradient-to-r
          from-[#B14572]
          to-[#C94F7B]
          text-lg
          font-semibold
          text-white
          shadow-[0_15px_35px_rgba(177,69,114,.35)]
        "
      >
        Send RSVP

        <Send size={18} />
      </motion.button>
    </form>
  );
}