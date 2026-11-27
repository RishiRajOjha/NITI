import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { useState } from "react";
import { Section, SectionHeading } from "./Section";
import { EASE, Mandala } from "./Ornaments";
import { FAMILIES } from "@/lib/wedding";

function FamilyFigure({ bride }: { bride: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      className="h-8 w-8"
    >
      {bride ? (
        <>
          <path d="M16 5a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0v-2a5 5 0 0 0-5-5Z" />
          <path d="M11 9 8 25h16l-3-16M11 12l-4 3m14-3 4 3M10 20h12M12 25l-2 4m10-4 2 4" />
          <path d="M12 8c1-3 7-3 8 0" />
        </>
      ) : (
        <>
          <path d="M11 12a5 5 0 0 1 10 0v1a5 5 0 0 1-10 0v-1Z" />
          <path d="M9 10c1-5 13-5 14 0l-2-1-2 2-3-2-3 2-2-1-2 1Z" />
          <path d="M11 18c-4 1-6 4-6 8h22c0-4-2-7-6-8M16 18v8" />
        </>
      )}
    </svg>
  );
}

export function Family() {
  const [openFamily, setOpenFamily] = useState<number | null>(null);

  return (
    <Section id="family">
      <SectionHeading
        eyebrow="With love"
        title="Meet The Families"
        subtitle="Behind every new beginning there are the people, stories and relationships that make it special and here's a little introduction to the families bringing this occasion to life"
      />

      <div className="grid gap-7 md:grid-cols-2">
        {FAMILIES.map((f, i) => (
          <motion.div
            key={f.name}
            initial={{ opacity: 0, y: 46, rotateY: i % 2 === 0 ? -8 : 8, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: i * 0.12, ease: EASE }}
            whileHover={{ y: -8, rotateY: i === 0 ? 2 : -2 }}
            className="glass-card luxe-hover hover:luxe-hover-on group relative overflow-hidden rounded-[2rem] p-2 text-center shadow-[0_20px_65px_color-mix(in_oklab,var(--gold)_10%,transparent)]"
          >
            <Mandala
              position="absolute"
              className="-right-10 -top-10 h-48 w-48 opacity-20 transition-opacity duration-500 group-hover:opacity-40"
            />
            <span className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-dashed border-gold/35 transition-colors duration-500 group-hover:border-gold/60" />
            <span className="shimmer absolute inset-x-0 top-0 h-px" />

            <button
              type="button"
              aria-expanded={openFamily === i}
              onClick={() => setOpenFamily((current) => (current === i ? null : i))}
              className="relative z-10 block w-full rounded-[1.6rem] px-6 py-9 outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-10 sm:py-11"
            >
              <motion.span
                animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/45 bg-gold/10 text-gold shadow-[0_0_30px_color-mix(in_oklab,var(--gold)_18%,transparent)]"
              >
                <FamilyFigure bride={i === 0} />
              </motion.span>
              <p className="mt-5 font-sans text-[0.64rem] uppercase tracking-[0.38em] text-muted-foreground">
                {f.side}
              </p>
              <h3 className="mt-3 font-display text-3xl font-light gold-text">{f.name}</h3>
              <span className="mx-auto mt-3 inline-flex rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                {f.heritage}
              </span>
              <p className="mx-auto mt-3 max-w-sm font-serif text-base leading-relaxed text-foreground/80">
                {f.parents}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                className="gold-rule mx-auto my-6 w-24 origin-center opacity-60"
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={openFamily === i ? "open" : "closed"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mx-auto flex max-w-sm items-center justify-center gap-2 text-sm leading-relaxed text-foreground/80"
                >
                  {openFamily === i ? (
                    <>
                      <Heart className="h-4 w-4 shrink-0 fill-primary/20 text-primary" />
                      <span>{f.text}</span>
                    </>
                  ) : (
                    <span className="font-sans text-[0.62rem] uppercase tracking-[0.2em] text-gold">
                      Tap to read their invitation
                    </span>
                  )}
                </motion.span>
              </AnimatePresence>
              <span className="mt-6 inline-flex items-center gap-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-gold/80">
                <Sparkles size={13} />
                {openFamily === i ? "With love and blessings" : "A family invitation"}
              </span>
            </button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
