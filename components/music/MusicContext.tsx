"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  ReactNode,
  useEffect,
} from "react";

import { playlist } from "./musicData";

interface MusicContextType {
  currentSong: number;
  playing: boolean;
  currentTime: number;
  duration: number;

  audioRef: React.RefObject<HTMLAudioElement | null>;

  play: () => void;
  pause: () => void;
  toggle: () => void;

  next: () => void;
  previous: () => void;

  seek: (time: number) => void;

  changeSong: (index: number) => void;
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

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () =>
      setCurrentTime(audio.currentTime);

    const loaded = () =>
      setDuration(audio.duration || 0);

    const ended = () => {
      next();
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", loaded);
    audio.addEventListener("ended", ended);

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateTime
      );

      audio.removeEventListener(
        "loadedmetadata",
        loaded
      );

      audio.removeEventListener("ended", ended);
    };
  }, [currentSong]);

  const play = () => {
    audioRef.current?.play();
    setPlaying(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };

  const toggle = () => {
    playing ? pause() : play();
  };

  const next = () => {
    const nextIndex =
      (currentSong + 1) % playlist.length;

    setCurrentSong(nextIndex);

    setCurrentTime(0);

    setTimeout(() => {
      audioRef.current?.load();

      if (playing) {
        audioRef.current?.play();
      }
    }, 100);
  };

  const previous = () => {
    const prev =
      currentSong === 0
        ? playlist.length - 1
        : currentSong - 1;

    setCurrentSong(prev);

    setCurrentTime(0);

    setTimeout(() => {
      audioRef.current?.load();

      if (playing) {
        audioRef.current?.play();
      }
    }, 100);
  };

  const seek = (time: number) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = time;

    setCurrentTime(time);
  };

  const changeSong = (index: number) => {
    setCurrentSong(index);

    setCurrentTime(0);

    setTimeout(() => {
      audioRef.current?.load();

      if (playing) {
        audioRef.current?.play();
      }
    }, 100);
  };

  return (
    <MusicContext.Provider
      value={{
        currentSong,
        playing,
        currentTime,
        duration,

        audioRef, // it showing error

        play,
        pause,
        toggle,

        next,
        previous,

        seek,

        changeSong,
      }}
    >
      <audio
        ref={audioRef}
        src={playlist[currentSong].audio}
      />

      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error(
      "useMusic must be used inside MusicProvider"
    );
  }

  return context;
}