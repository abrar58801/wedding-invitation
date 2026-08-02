"use client";

import { useState } from "react";

import SplashScreen from "@/components/splash/SplashScreen";
import LockScreen from "@/components/lock/LockScreen";

import HeroScreen from "@/components/hero/HeroScreen";
import StorySection from "@/components/story/StorySection";
import CoupleSection from "@/components/couple/CoupleSection";
import EventsSection from "@/components/events/EventsSection";
import VenueSection from "@/components/venue/ VenueSection";
import MusicSection from "@/components/music/MusicSection";
import ThankYouSection from "@/components/thankyou/ThankYouSection";

import { MusicProvider } from "@/components/music/MusicContext";

export default function Home() {
  const [screen, setScreen] = useState<
    "splash" | "lock" | "home"
  >("splash");

  return (
    <MusicProvider>
      {screen === "splash" && (
        <SplashScreen
          onContinue={() => setScreen("lock")}
        />
      )}

      {screen === "lock" && (
        <LockScreen
          onUnlock={() => setScreen("home")}
        />
      )}

      {screen === "home" && (
        <main className="min-h-screen bg-pink-50">
          <div className="mx-auto max-w-[430px] bg-white shadow-2xl">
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
          </div>
        </main>
      )}
    </MusicProvider>
  );
}