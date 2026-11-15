import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronDown, Heart } from "lucide-react";
import hero from "@/assets/hero-palace.jpg";
import { WEDDING } from "@/lib/wedding";
import { EASE, Mandala } from "./Ornaments";

const letters = (word: string) => word.split("");

function NameReveal({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="inline-flex">
      {letters(text).map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          initial={{ opacity: 0, y: 46, rotateX: -80, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: delay + i * 0.07, ease: EASE }}
          className="gold-text inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img
          src={hero}
          alt="Royal Indian palace archway decorated with marigolds for the wedding of Aditi and Nihar"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/25 dark:bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
        {/* vignette for a framed, cinematic feel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 42%, color-mix(in oklab, var(--background) 78%, transparent) 100%)",
          }}
        />
      </motion.div>

      {/* ceremonial arch of light behind the names */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: EASE }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-[5] h-[86vmin] w-[86vmin] -translate-x-1/2 -translate-y-1/2"
      >
        <Mandala className="h-full w-full opacity-40" />
      </motion.div>

      <motion.div
        style={{ opacity: fade, y: lift }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18, letterSpacing: "0.9em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.5em" }}
          transition={{ delay: 0.2, duration: 1.4, ease: EASE }}
          className="font-sans text-[0.7rem] uppercase text-muted-foreground"
        >
          {WEDDING.brand}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 1, ease: EASE }}
          className="mt-4 font-serif text-xs italic tracking-[0.12em] text-primary/90 sm:text-sm"
        >
          When Rohtas Wale Meet Bikaner Wale
        </motion.p>

        <h1
          style={{ perspective: 900 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-5xl font-light leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          <NameReveal text="Aditi" delay={0.4} />
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
            className="inline-flex"
          >
            <motion.span
              animate={{ scale: [1, 1.22, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Heart className="h-7 w-7 fill-primary text-primary sm:h-9 sm:w-9" />
            </motion.span>
          </motion.span>
          <NameReveal text="Nihar" delay={1.05} />
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 1.1, ease: EASE }}
          className="gold-rule mt-8 w-40 max-w-[60%] origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.65, duration: 1, ease: EASE }}
          className="mt-8 max-w-md font-serif text-base leading-relaxed text-foreground/80 sm:text-lg"
        >
          With the blessings of our families, we invite you to join us in Bikaner for our wedding
          celebrations.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1, ease: EASE }}
          className="mt-7 font-sans text-sm uppercase tracking-[0.34em] text-primary"
        >
          {WEDDING.dateLabel}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.95, duration: 1, ease: EASE }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() =>
            document.getElementById("cultures")?.scrollIntoView({ behavior: "smooth" })
          }
          className="group relative mt-11 overflow-hidden rounded-full px-10 py-4 font-sans text-[0.72rem] uppercase tracking-[0.28em] text-primary-foreground"
          style={{ background: "var(--gradient-royal)", boxShadow: "var(--shadow-glow)" }}
        >
          <span className="relative z-10">Meet Our Two Cultures</span>
          <span className="shimmer absolute inset-0 opacity-60" />
          <motion.span
            aria-hidden
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-gold/60"
          />
        </motion.button>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.4em] text-muted-foreground">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 9, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="text-gold"
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.div>
    </section>
  );
}
