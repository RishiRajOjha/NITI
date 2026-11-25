import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "@/components/wedding/Navbar";
import { Hero } from "@/components/wedding/Hero";
import { Story } from "@/components/wedding/Story";
import { GuestGuide } from "@/components/wedding/GuestGuide";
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

const TITLE = "Rohtas Wale Meet Bikaner Wale · Aditi & Nihar";
const DESCRIPTION =
  "Bihari and Punjabi families come together in Bikaner to celebrate Aditi Ojha and Nihar Chalana, 10–12 December 2026. View the schedule, venue and guest guide.";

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
          name: "Aditi & Nihar Wedding Celebrations",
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
        <GuestGuide />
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
