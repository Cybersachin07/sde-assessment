import Hero from "@/components/sections/Hero";
import RsvpBar from "@/components/RsvpBar";
import IntroContent from "@/components/IntroContent";
import WhatWeExplore from "@/components/WhatWeExplore";
import FeaturedSpeakers from "@/components/FeaturedSpeakers";
import EventAgenda from "@/components/EventAgenda";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <RsvpBar />
      <IntroContent />
      <WhatWeExplore />
      <FeaturedSpeakers />
      <InsightsSection />
      <EventAgenda />
      <Footer />

    </>
  );
}
