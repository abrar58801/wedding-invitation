"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";

import { playlist } from "./musicData";
import { useMusic } from "./MusicContext";

export default function VinylPlayer() {
  const {
    audioRef,

    currentSong,
    playing,

    currentTime,
    duration,

    toggle,
    next,
    previous,
    seek,
  } = useMusic();

  const song = playlist[currentSong];

  // Load new song whenever playlist changes
  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.load();

    if (playing) {
      audioRef.current
        .play()
        .catch(() => {});
    }
  }, [currentSong]);

  // Sync play/pause state
  useEffect(() => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current
        .play()
        .catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [playing]);

  const handleSeek = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    seek(Number(e.target.value));
  };

  const formatTime = (time: number) => {
    if (!time || Number.isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="rounded-[36px] bg-white/70 p-8 shadow-2xl backdrop-blur-xl">

      {/* Current Event */}
      <div className="mb-6 text-center">
        <p className="text-sm uppercase tracking-[4px] text-pink-500">
          {song.event}
        </p>

        <h3 className="mt-2 text-2xl font-bold text-[#B14572]">
          {song.title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {song.artist}
        </p>
      </div>

      {/* Vinyl starts here */}
            {/* Vinyl Area */}
      <div className="relative mx-auto flex h-80 w-80 items-center justify-center">

        {/* Needle */}
        <motion.div
          animate={{
            rotate: playing ? 20 : -25,
          }}
          transition={{
            duration: 0.5,
          }}
          className="absolute right-8 top-4 z-30 origin-top"
        >
          <Image
            src="/music/needle.png"
            alt="Needle"
            width={120}
            height={120}
            priority
          />
        </motion.div>

        {/* Vinyl */}
        <motion.div
          animate={{
            rotate: playing ? 360 : 0,
          }}
          transition={{
            duration: 6,
            ease: "linear",
            repeat: playing ? Infinity : 0,
          }}
          className="relative h-72 w-72"
        >
          <Image
            src="/music/vinyl.png"
            alt="Vinyl"
            fill
            className="object-contain"
            priority
          />

          {/* Event Cover */}
          <motion.div
            key={song.id}
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 0.4,
            }}
            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white shadow-xl"
          >
            <Image
              src={song.cover}
              alt={song.event}
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Progress */}
      <div className="mt-10">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="h-2 w-full cursor-pointer accent-pink-500"
        />

        <div className="mt-2 flex justify-between text-sm text-gray-500">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-8">

        <button
          onClick={previous}
          className="rounded-full bg-pink-100 p-3 transition-all duration-300 hover:scale-110 hover:bg-pink-200"
        >
          <SkipBack size={24} />
        </button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggle}
          className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 p-5 text-white shadow-xl"
        >
          {playing ? (
            <Pause size={30} />
          ) : (
            <Play
              size={30}
              className="ml-1"
            />
          )}
        </motion.button>

        <button
          onClick={next}
          className="rounded-full bg-pink-100 p-3 transition-all duration-300 hover:scale-110 hover:bg-pink-200"
        >
          <SkipForward size={24} />
        </button>
      </div>

      {/* Song Counter */}
      <div className="mt-6 text-center text-sm text-gray-500">
        {currentSong + 1} / {playlist.length}
      </div>
    </div>
  );
}