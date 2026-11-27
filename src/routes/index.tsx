import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "@/components/wedding/Navbar";
import { Hero } from "@/components/wedding/Hero";
import { Story } from "@/components/wedding/Story";
import { Events } from "@/components/wedding/Events";
import { Countdown } from "@/components/wedding/Countdown";
import { Gallery } from "@/components/wedding/Gallery";
import { Family } from "@/components/wedding/Family";
import { Venue } from "@/components/wedding/Venue";
import { WeddingPrelude } from "@/components/wedding/WeddingPrelude";
import { Blessings } from "@/components/wedding/Blessings";
import { Footer } from "@/components/wedding/Footer";
import { FloatingActions } from "@/components/wedding/FloatingActions";
import { InvitationGate } from "@/components/wedding/InvitationGate";
import { ScrollProgress } from "@/components/wedding/ScrollProgress";
import { Fireflies, Petals } from "@/components/wedding/Particles";

const TITLE = "NiTi Ki Shaadi · Nihar & Aditi";
const DESCRIPTION =
  "A Bihari and Punjabi family celebration in Bikaner for Nihar Chalana and Aditi Ojha, 10–12 December 2026";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          name: "NiTi Ki Shaadi",
          startDate: "2026-12-10",
          endDate: "2026-12-13",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          description: DESCRIPTION,
          location: {
            "@type": "Place",
            name: "Sadul Club",
            address: "Veer Durgadas Circle, Civil Lines, Bikaner, Rajasthan",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative overflow-x-hidden">
      <InvitationGate onOpen={() => setOpened(true)} />
      <ScrollProgress />
      <Petals />
      <Fireflies />
      <Navbar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Hero />
        <Story />
        <WeddingPrelude />
        <Events />
        <Countdown />
        <Gallery />
        <Family />
        <Venue />
        <Blessings />
        <Footer />
      </motion.div>

      <FloatingActions />
    </main>
  );
}
