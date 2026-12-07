import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MatchCenter } from "@/components/MatchCenter";
import { NewsHub } from "@/components/NewsHub";
import { ClubIdentitySection } from "@/components/ClubIdentitySection";
import { StadiumSection } from "@/components/StadiumSection";
import { SquadSection } from "@/components/SquadSection";
import { MembersAndStoreSection } from "@/components/MembersAndStoreSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-aurinegro-black text-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MatchCenter />
        <NewsHub />
        <ClubIdentitySection />
        <StadiumSection />
        <SquadSection />
        <MembersAndStoreSection />
      </main>
      <Footer />
    </div>
  );
}
