"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMusic } from "@/components/music/MusicContext";

interface LockScreenProps {
    onUnlock: () => void;
}

export default function LockScreen({
    onUnlock,
}: LockScreenProps) {
    const { play } = useMusic();
    const handleUnlock = async () => {
        await play();
        onUnlock();
    };
    return (
        <section className="mx-auto max-w-[430px] bg-white shadow-2xl relative h-screen w-full overflow-hidden">

            {/* Background */}
            <Image
                src="/images/lock-bg.jpg"
                alt="Wedding Couple"
                fill
                priority
                sizes="(max-width: 430px) 100vw, 430px"
                className="object-cover"
            />

            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-pink-100/15 via-transparent to-black/15" />


            {/* Bottom Area */}
            <div className="absolute bottom-24 left-0 right-0 z-20 flex flex-col items-center gap-6">

                <motion.p
                    animate={{
                        y: [0, -6, 0],
                        opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.8,
                    }}
                    className="mb-6 text-base font-medium text-white drop-shadow-lg"
                >
                    Click on Lock Button to Enter
                </motion.p>

                {/* Premium Lock Button */}
                <div className="relative flex items-center justify-center">

                    {/* Outer Glow */}
                    <motion.div
                        animate={{
                            scale: [1, 1.35, 1],
                            opacity: [0.55, 0.15, 0.55],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute h-32 w-32 rounded-full bg-pink-300 blur-3xl"
                    />

                    {/* Middle Ring */}
                    <motion.div
                        animate={{
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                        }}
                        className="
      absolute
      h-24
      w-24
      rounded-full
      border
      border-pink-200/70
    "
                    />

                    {/* Main Button */}
                    <motion.button
                        whileTap={{ scale: 0.92 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={handleUnlock}
                        className="
      relative
      flex
      h-20
      w-20
      items-center
      justify-center
      rounded-full
      border
      border-white/80
      bg-white/30
      backdrop-blur-3xl
      shadow-[0_0_40px_rgba(255,192,203,0.9)]
    "
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="5" y="11" width="14" height="10" rx="2" />
                            <path d="M8 11V8a4 4 0 118 0v3" />
                        </svg>
                    </motion.button>

                </div>


            </div>

        </section>
    );
}

