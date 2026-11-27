import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Section } from "./Section";
import { EASE } from "./Ornaments";
import celebrationArtwork from "@/assets/rohtas-bikaner-celebration.png";
import { WEDDING } from "@/lib/wedding";

export function WeddingPrelude() {
  return (
    <Section id="wedding-prelude" className="py-12 sm:py-16 lg:py-20">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative mx-auto mb-10 max-w-2xl text-center sm:mb-14"
      >
        <p className="font-sans text-[0.62rem] uppercase tracking-[0.34em] text-gold">
          A Date to Remember
        </p>
        <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
          A Celebration in Full Bloom
        </h2>
      </motion.header>

      <motion.figure
        initial={{ opacity: 0, y: 24, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.6rem] border border-gold/55 bg-[#fff7e6] shadow-[0_28px_90px_color-mix(in_oklab,var(--maroon)_18%,transparent)] sm:rounded-[2rem]"
      >
        <img
          src={celebrationArtwork}
          alt="A festive wedding illustration with a floral mandap, traditional celebrations and Punjabi dhol players"
          width={1376}
          height={768}
          className="aspect-[43/24] w-full object-cover"
        />
        <figcaption className="absolute left-1/2 top-[91%] w-[48%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display text-sm leading-tight text-[#702d3a] drop-shadow-[0_1px_0_rgba(255,244,218,0.85)] sm:text-2xl">
          Nihar Weds Aditi
        </figcaption>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35"
        />
      </motion.figure>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
        className="relative mx-auto mt-8 max-w-3xl"
      >
        <span
          aria-hidden="true"
          className="absolute left-[8%] right-[8%] top-0 h-4 -translate-y-1/2 rounded-full border border-[#d6b563] bg-[#702d3a] shadow-[0_4px_12px_rgba(70,30,20,0.2)] sm:h-5"
        />
        <div className="relative overflow-hidden rounded-[1.7rem] border border-gold/45 bg-[linear-gradient(135deg,#fffaf0_0%,#f6ead3_52%,#fffaf0_100%)] px-5 py-6 text-center shadow-[0_18px_55px_color-mix(in_oklab,var(--maroon)_12%,transparent)] sm:px-8 sm:py-8">
          <p className="flex items-center justify-center gap-1.5 font-sans text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
            <MapPin size={13} className="text-gold" />
            Sadul Club · Bikaner
          </p>

          <div className="mx-auto my-5 flex max-w-xs items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-xs text-gold">❖</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-gold">
            Save the Date
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[#672837] sm:text-4xl">
            12 December 2026
          </p>
          <p className="mt-1 font-serif text-base text-muted-foreground">Saturday</p>
        </div>
      </motion.div>
    </Section>
  );
}
