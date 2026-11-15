import { motion } from "motion/react";
import { Section, SectionHeading } from "./Section";
import { EASE } from "./Ornaments";
import celebrationArtwork from "@/assets/rohtas-bikaner-celebration.png";

export function CulturalUnion() {
  return (
    <Section id="cultures" className="py-20 sm:py-24 lg:py-28">
      <SectionHeading
        eyebrow="Rohtas · Bihar  ✦  Bikaner · Rajasthan"
        title="Two Cultures, One Celebration"
        subtitle="Bihari traditions and Punjabi spirit come together as Aditi and Nihar’s families gather in Bikaner."
      />

      <motion.figure
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[1.6rem] border border-gold/55 bg-[#fff7e6] shadow-[0_28px_90px_color-mix(in_oklab,var(--maroon)_22%,transparent)] sm:rounded-[2rem]"
      >
        <img
          src={celebrationArtwork}
          alt="A festive illustration bringing together Bihari wedding traditions and Punjabi celebration around Aditi and Nihar"
          width={1376}
          height={768}
          className="aspect-[43/24] w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35"
        />

        <div className="absolute left-1/2 top-[14%] w-[56%] max-w-[34rem] -translate-x-1/2 rounded-xl border border-[#e7c56e] bg-[#642638]/95 px-2.5 py-2 text-center shadow-[0_8px_28px_rgba(47,20,20,0.35)] backdrop-blur-sm sm:rounded-2xl sm:px-7 sm:py-3">
          <p className="font-sans text-[0.43rem] uppercase tracking-[0.18em] text-[#f3d994] sm:text-[0.62rem] sm:tracking-[0.28em]">
            When two cultures come together
          </p>
          <h2 className="mt-1 font-display text-[0.82rem] font-semibold leading-tight text-[#fff1c8] sm:text-3xl">
            Rohtas Wale Meet Bikaner Wale
          </h2>
        </div>

        <figcaption className="absolute inset-x-0 bottom-[4%] text-center text-[#672837]">
          <p className="font-display text-sm font-semibold sm:text-2xl">Aditi & Nihar</p>
          <p className="mt-0.5 font-sans text-[0.5rem] font-medium uppercase tracking-[0.1em] sm:text-[0.62rem] sm:tracking-[0.25em]">
            Rohtas · Bihar <span aria-hidden="true">✦</span> Bikaner · Rajasthan
          </p>
        </figcaption>
      </motion.figure>

      <p className="mt-7 text-center font-serif text-sm italic text-muted-foreground sm:text-base">
        From Bihar’s warmth to Punjab’s festive spirit — one joyful celebration in Bikaner.
      </p>
    </Section>
  );
}
