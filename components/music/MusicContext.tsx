"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";

import { playlist } from "./musicData";

interface MusicContextType {
  currentSong: number;
  playing: boolean;
  currentTime: number;
  duration: number;

  audioRef: React.RefObject<HTMLAudioElement | null>;

  play: () => Promise<void>;
  pause: () => void;
  toggle: () => void;

  next: () => void;
  previous: () => void;
  changeSong: (index: number) => void;

  seek: (time: number) => void;
}

const MusicContext = createContext<MusicContextType | null>(null);

export function MusicProvider({
  children,
}: {
  children: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [currentSong, setCurrentSong] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const play = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch (err) {
      console.error("Unable to play audio", err);
    }
  };

  const pause = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };

  const toggle = () => {
    playing ? pause() : play();
  };

  const next = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length);
  };

  const previous = () => {
    setCurrentSong((prev) =>
      prev === 0 ? playlist.length - 1 : prev - 1
    );
  };

  const changeSong = (index: number) => {
    setCurrentSong(index);
  };

  const seek = (time: number) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // Update audio source whenever song changes
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.load();

    if (playing) {
      play();
    }
  }, [currentSong]);

  // Audio Events
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const handleLoaded = () => {
      setDuration(audio.duration || 0);
    };

    const handleTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      next();
    };

    const handlePlay = () => {
      setPlaying(true);
    };

    const handlePause = () => {
      setPlaying(false);
    };

    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  return (
    <MusicContext.Provider
      value={{
        currentSong,
        playing,
        currentTime,
        duration,
        audioRef,
        play,
        pause,
        toggle,
        next,
        previous,
        changeSong,
        seek,
      }}
    >
      <audio
        ref={audioRef}
        preload="metadata"
      >
        <source
          src={playlist[currentSong].audio}
          type="audio/mpeg"
        />
        Your browser does not support audio.
      </audio>

      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider");
  }

  return context;
}