import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { EASE } from "./Ornaments";

export function Blessings() {
  return (
    <Section id="blessings" className="py-20 sm:py-24">
      <SectionHeading
        eyebrow="With love"
        title="Wishes & Blessings"
        subtitle="Your presence and kind wishes will make every moment even more special"
      />

      <motion.aside
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="glass-card relative mx-auto flex max-w-xl flex-col items-center overflow-hidden rounded-[2rem] border border-gold/30 p-6 text-center shadow-[0_20px_65px_color-mix(in_oklab,var(--gold)_10%,transparent)] sm:p-8"
      >
        <span className="shimmer absolute inset-x-0 top-0 h-px" />
        <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-gold/15" />
        <span className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full border border-gold/15" />

        <span className="relative grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <Heart size={21} />
        </span>
        <p className="relative mt-3 font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">
          A note from Nihar & Aditi
        </p>
        <div className="gold-rule relative mx-auto mt-5 w-24 opacity-60" />

        <p className="relative mt-5 max-w-md font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">
          We can&apos;t wait to celebrate, laugh and make beautiful memories with you in Bikaner
        </p>
        <p className="relative mt-4 max-w-md font-serif text-base leading-relaxed text-muted-foreground">
          Bring your warmest wishes and blessings to share with us during the celebrations
        </p>

        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 font-sans text-[0.58rem] uppercase tracking-[0.16em] text-gold">
          <span>10–12 December 2026</span>
          <span aria-hidden="true">·</span>
          <span>Sadul Club · Bikaner</span>
        </div>
      </motion.aside>
    </Section>
  );
}
