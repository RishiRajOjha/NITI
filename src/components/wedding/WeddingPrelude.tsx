import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import { Section } from "./Section";
import { EASE } from "./Ornaments";
import celebrationArtwork from "@/assets/rohtas-bikaner-celebration.png";
import { WEDDING } from "@/lib/wedding";

export function WeddingPrelude() {
  const [dateRevealed, setDateRevealed] = useState(false);

  return (
    <Section id="wedding-prelude" className="py-12 sm:py-16 lg:py-20">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative mx-auto mb-7 max-w-2xl text-center sm:mb-9"
      >
        <p className="font-sans text-[0.62rem] uppercase tracking-[0.34em] text-gold">
          A moment of celebration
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
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[1.6rem] border border-gold/55 bg-[#fff7e6] shadow-[0_28px_90px_color-mix(in_oklab,var(--maroon)_18%,transparent)] sm:rounded-[2rem]"
      >
        <img
          src={celebrationArtwork}
          alt="A festive wedding illustration with a floral mandap, traditional celebrations and Punjabi dhol players"
          width={1376}
          height={768}
          className="aspect-[43/24] w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35"
        />
        <figcaption className="absolute inset-x-0 bottom-[5%] text-center font-display text-[0.7rem] font-semibold tracking-wide text-[#672837] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)] sm:text-base">
          Aditi & Nihar
        </figcaption>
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
        <div className="relative select-none overflow-hidden rounded-[1.7rem] border border-gold/45 bg-[linear-gradient(135deg,#fffaf0_0%,#f6ead3_52%,#fffaf0_100%)] px-5 pb-5 pt-6 text-center shadow-[0_18px_55px_color-mix(in_oklab,var(--maroon)_12%,transparent)] sm:px-8 sm:pb-7 sm:pt-8">
          <p className="flex items-center justify-center gap-1.5 font-sans text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
            <MapPin size={13} className="text-gold" />
            Sadul Club · Bikaner
          </p>

          <div className="mx-auto my-5 flex max-w-xs items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-xs text-gold">❖</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <motion.button
            type="button"
            drag={dateRevealed ? false : "y"}
            dragConstraints={{ top: 0, bottom: 48 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (info.offset.y > 24) setDateRevealed(true);
            }}
            onClick={() => setDateRevealed(true)}
            animate={dateRevealed ? { y: 0 } : {}}
            aria-expanded={dateRevealed}
            aria-controls="wedding-date-reveal"
            className="mx-auto inline-flex min-h-12 cursor-grab touch-none select-none items-center justify-center gap-3 rounded-full border border-gold/45 bg-white/70 px-6 py-3 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-[#702d3a] shadow-[0_6px_18px_rgba(70,30,20,0.08)] transition-colors hover:bg-white active:cursor-grabbing sm:text-xs"
          >
            <span>{dateRevealed ? "The dates are revealed" : "Pull down to reveal the date"}</span>
            <motion.span
              animate={dateRevealed ? { rotate: 180 } : { y: [0, 4, 0] }}
              transition={
                dateRevealed
                  ? { duration: 0.3 }
                  : { repeat: Infinity, duration: 1.8, ease: "easeInOut" }
              }
            >
              <ChevronDown size={16} />
            </motion.span>
          </motion.button>

          <motion.div
            id="wedding-date-reveal"
            aria-hidden={!dateRevealed}
            initial={false}
            animate={{
              height: dateRevealed ? "auto" : 0,
              opacity: dateRevealed ? 1 : 0,
            }}
            transition={{ duration: 0.55, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              <p className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-gold">
                Wedding festivities
              </p>
              <p className="mt-1 font-display text-2xl font-medium text-[#672837] sm:text-3xl">
                {WEDDING.dateRange}
              </p>
              <p className="mt-1 font-serif text-sm italic text-muted-foreground">
                Three days · one joyful celebration
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
