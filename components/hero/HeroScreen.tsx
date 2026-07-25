"use client";

import Image from "next/image";
import HeroHeader from "./HeroHeader";
import DateCard from "./DateCard";
import Countdown from "./Countdown";
import ScrollButton from "./ScrollButton";
import BottomDock from "../navigation/BottomDock";

export default function HeroScreen() {
  return (
    <section id="home" className="relative mx-auto h-screen w-full max-w-[430px] overflow-hidden bg-[#FFF7FA]">

      {/* Background */}
      <Image
        src="/background/hero-bg.jpg"
        alt="Wedding"
        fill
        priority
        sizes="430px"
        className="object-cover"
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-white/10" />

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col">

        {/* Header */}
        <HeroHeader />

        {/* Date */}
        <DateCard />

        {/* Heart */}
        {/* <div className="mt-3 text-center text-pink-500 text-2xl">
          ❤
        </div> */}


        {/* Spacer */}
        <div className="flex-1" />

        {/* Countdown */}
        <div className="mt-4 px-4">
          <Countdown />
        </div>

        {/* Scroll */}
        <div className="mt-4 flex justify-center">
          <ScrollButton />
        </div>

        {/* Bottom Space */}
        <div className="h-28" />

      </div>

      {/* Navigation */}
      <div className="absolute bottom-4 left-4 right-4 z-30">
        <BottomDock />
      </div>

    </section>
  );
}