"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";

import { music } from "./musicData";

export default function VinylPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrent(audio.currentTime);
    const loaded = () => setDuration(audio.duration || 0);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", loaded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", loaded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = Number(e.target.value);
    setCurrent(audio.currentTime);
  };

  const format = (time: number) => {
    if (!time) return "0:00";

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-[36px] bg-white/70 p-8 shadow-xl backdrop-blur-md">
      <audio
        ref={audioRef}
        src={music.audio}
      />

      {/* Vinyl */}
      <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
        {/* Needle */}
        <motion.div
          animate={{
            rotate: playing ? 20 : -25,
          }}
          transition={{
            duration: 0.6,
          }}
          className="absolute right-8 top-3 z-20 origin-top"
        >
          <Image
            src="/music/needle.png"
            alt=""
            width={110}
            height={110}
          />
        </motion.div>

        {/* Record */}
        <motion.div
          animate={{
            rotate: playing ? 360 : 0,
          }}
          transition={{
            duration: 6,
            ease: "linear",
            repeat: playing ? Infinity : 0,
          }}
          className="relative h-64 w-64"
        >
          <Image
            src="/music/vinyl.png"
            alt=""
            fill
            className="object-contain"
          />

          {/* Center */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-rose-500 shadow-xl"
          >
            <span className="text-3xl text-white">
              ❤
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={current}
          onChange={seek}
          className="h-1 w-full cursor-pointer accent-pink-500"
        />

        <div className="mt-2 flex justify-between text-sm text-gray-500">
          <span>{format(current)}</span>
          <span>{format(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-8">
        <button className="rounded-full bg-pink-100 p-3 transition hover:scale-105">
          <SkipBack size={22} />
        </button>

        <button
          onClick={togglePlay}
          className="rounded-full bg-pink-500 p-5 text-white shadow-xl transition hover:scale-105"
        >
          {playing ? (
            <Pause size={30} />
          ) : (
            <Play
              size={30}
              className="ml-1"
            />
          )}
        </button>

        <button className="rounded-full bg-pink-100 p-3 transition hover:scale-105">
          <SkipForward size={22} />
        </button>
      </div>
    </div>
  );
}