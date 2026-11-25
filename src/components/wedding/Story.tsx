import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Section, SectionHeading } from "./Section";
import { EASE } from "./Ornaments";
import { STORY } from "@/lib/wedding";

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="story">
      <SectionHeading
        eyebrow="With the blessings of our families"
        title="The Wedding Celebration"
        subtitle="A joyous gathering of two families, shared through the traditions and festivities of our wedding."
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-3xl">
        <span className="absolute left-4 top-0 h-full w-px bg-gold/25 md:left-1/2" />
        <motion.span
          style={{ height }}
          className="absolute left-4 top-0 w-px bg-gradient-to-b from-transparent via-gold to-gold/40 md:left-1/2"
        />

        <div className="space-y-14">
          {STORY.map((s, i) => (
            <motion.article
              key={s.chapter}
              initial={{ opacity: 0, y: 44, x: i % 2 === 0 ? -22 : 22, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
              className={`group relative z-10 pl-12 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease: EASE }}
                className={`absolute left-[9px] top-7 z-20 h-3 w-3 rounded-full bg-gold md:left-auto ${
                  i % 2 === 0 ? "md:-right-[6px]" : "md:-left-[6px]"
                }`}
                style={{
                  boxShadow: "0 0 16px 3px color-mix(in oklab, var(--gold) 60%, transparent)",
                }}
              >
                <motion.span
                  animate={{ scale: [1, 2.4], opacity: [0.55, 0] }}
                  transition={{ repeat: Infinity, duration: 2.6, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full bg-gold"
                />
              </motion.span>

              <div className="rounded-2xl border border-gold/25 bg-card/90 p-5 shadow-[0_12px_35px_color-mix(in_oklab,var(--gold)_7%,transparent)] backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:border-gold/50 group-hover:shadow-[0_18px_45px_color-mix(in_oklab,var(--gold)_16%,transparent)] sm:p-6">
                <p className="inline-flex max-w-full items-center rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 font-sans text-[0.61rem] uppercase leading-relaxed tracking-[0.18em] text-gold">
                  {s.chapter}
                </p>
                <h3 className="mt-3 text-2xl font-light transition-colors duration-500 group-hover:text-primary">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
