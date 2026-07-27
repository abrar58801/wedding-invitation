"use client";

import { useState } from "react";

import SplashScreen from "@/components/splash/SplashScreen";
import LockScreen from "@/components/lock/LockScreen";

import HeroScreen from "@/components/hero/HeroScreen";
import StorySection from "@/components/story/StorySection";
import CoupleSection from "@/components/couple/CoupleSection";
import EventsSection from "@/components/events/EventsSection";
import GallerySection from "@/components/gallery/GallerySection";
import VenueSection from "@/components/venue/ VenueSection";
import RSVPSection from "@/components/rsvp/RSVPSection";
import ThankYouSection from "@/components/thankyou/ThankYouSection";
import QuoteSection from "@/components/quote/QuoteSection";
import MusicSection from "@/components/music/MusicSection";
import { MusicProvider } from "@/components/music/MusicContext";

export default function Home() {
  const [screen, setScreen] = useState<
    "splash" | "lock" | "home"
  >("splash");

  if (screen === "splash") {
    return (
      <SplashScreen
        onContinue={() => setScreen("lock")}
      />
    );
  }

  if (screen === "lock") {
    return (
      <LockScreen
        onUnlock={() => setScreen("home")}
      />
    );
  }

  return (
    <main className="min-h-screen bg-pink-50">
      <div
        className="
          mx-auto
          max-w-[430px]
          bg-white
          shadow-2xl
        "
      >
        <MusicProvider>
        <HeroScreen />
        {/* <QuoteSection /> */}
        <StorySection />
        <CoupleSection />
        {/* <GallerySection /> */}
        <EventsSection />
        <VenueSection />
        <MusicSection />
        {/* <RSVPSection /> */}
        <ThankYouSection />
        </MusicProvider>
      </div>
    </main>
  );
}