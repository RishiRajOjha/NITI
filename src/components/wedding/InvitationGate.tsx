import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WEDDING } from "@/lib/wedding";
import couplePortrait from "@/assets/couple-02.jpeg";

const ease = [0.22, 1, 0.36, 1] as const;

/** Ornamental rotating mandala rings used by the loader and the card crest. */
function Mandala({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-gold/70"
      />
      <motion.span
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
        className="absolute inset-[14%] rounded-full border border-gold/40"
      />
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        className="absolute inset-[30%] rounded-full border border-dotted border-primary/40"
      />
      <motion.span
        animate={{ scale: [1, 1.18, 1], opacity: [0.55, 1, 0.55] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        className="absolute inset-[44%] rounded-full"
        style={{ background: "var(--gradient-gold)" }}
      />
    </div>
  );
}

const lines = [
  { key: "eyebrow", delay: 0.25 },
  { key: "names", delay: 0.45 },
  { key: "rule", delay: 0.65 },
  { key: "body", delay: 0.8 },
  { key: "date", delay: 0.95 },
  { key: "cta", delay: 1.15 },
];
const d = (k: string) => lines.find((l) => l.key === k)!.delay;

export function InvitationGate({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<"loading" | "card" | "gone">("loading");

  useEffect(() => {
    const t = setTimeout(() => setPhase("card"), 1900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase === "gone") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const reveal = () => {
    setPhase("gone");
    onOpen();
  };

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          exit={{ opacity: 0, scale: 1.08, filter: "blur(14px)" }}
          transition={{ duration: 1.1, ease }}
          className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-background px-6"
        >
          {/* soft royal glow bloom */}
          <motion.div
            aria-hidden
            animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--gold) 30%, transparent), transparent 68%)",
            }}
          />

          {/* opening curtain panels */}
          <AnimatePresence>
            {phase === "card" && (
              <>
                <motion.span
                  key="curtain-l"
                  aria-hidden
                  initial={{ x: 0 }}
                  animate={{ x: "-100%" }}
                  transition={{ duration: 1.5, ease }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
                  style={{ background: "var(--gradient-royal)" }}
                />
                <motion.span
                  key="curtain-r"
                  aria-hidden
                  initial={{ x: 0 }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, ease }}
                  className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
                  style={{ background: "var(--gradient-royal)" }}
                />
              </>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {phase === "loading" ? (
              <motion.div
                key="loading"
                exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease }}
                className="relative z-10 text-center"
              >
                <Mandala className="mx-auto h-24 w-24" />
                <motion.p
                  animate={{ opacity: [0.45, 1, 0.45] }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  className="mt-9 font-sans text-[0.62rem] uppercase tracking-[0.5em] text-muted-foreground"
                >
                  {WEDDING.brand}
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="card"
                initial={{ opacity: 0, y: 56, rotateX: -16, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.35, ease }}
                style={{ perspective: 1200 }}
                className="glass-card relative z-10 max-h-[calc(100svh-1rem)] w-full max-w-xl overflow-y-auto rounded-[2rem] px-5 py-4 text-center sm:max-h-[calc(100svh-2rem)] sm:px-10 sm:py-6"
              >
                <span className="shimmer absolute inset-x-0 top-0 h-px" />
                <span className="shimmer absolute inset-x-0 bottom-0 h-px" />

                {/* animated drawn border */}
                <motion.span
                  aria-hidden
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.4, delay: 0.5, ease }}
                  className="pointer-events-none absolute inset-5 rounded-[1.6rem] border border-dashed border-gold/30"
                />

                {/* corner filigree */}
                {[
                  "left-3 top-3",
                  "right-3 top-3 rotate-90",
                  "right-3 bottom-3 rotate-180",
                  "left-3 bottom-3 -rotate-90",
                ].map((pos, i) => (
                  <motion.span
                    key={pos}
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.8, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 + i * 0.12, ease }}
                    className={`pointer-events-none absolute ${pos} h-8 w-8 rounded-tl-2xl border-l border-t border-gold/60`}
                  />
                ))}

                <motion.div {...rise(0.15)} className="mx-auto mb-2">
                  <p className="font-serif text-xs tracking-[0.18em] text-gold">
                    ॥ श्री गणेशाय नमः ॥
                  </p>
                  <div className="relative mx-auto mt-2 h-40 w-32 overflow-hidden rounded-t-full border border-gold/60 p-1 shadow-[0_0_30px_color-mix(in_oklab,var(--gold)_22%,transparent)] sm:mt-4 sm:h-48 sm:w-40">
                    <img
                      src={couplePortrait}
                      alt="Nihar and Aditi in their wedding attire"
                      className="h-full w-full rounded-t-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                <motion.p
                  {...rise(d("eyebrow"))}
                  className="font-sans text-[0.6rem] uppercase tracking-[0.45em] text-muted-foreground"
                >
                  A BIHARI AND PUNJABI FAMILY CELEBRATION
                </motion.p>

                <motion.p
                  {...rise(d("names"))}
                  className="mt-4 font-display text-2xl font-light leading-tight text-[#702d3a] drop-shadow-[0_1px_0_rgba(255,244,218,0.85)] sm:mt-5 sm:text-4xl"
                >
                  Nihar{" "}
                  <motion.span
                    animate={{ scale: [1, 1.22, 1] }}
                    transition={{ repeat: Infinity, duration: 1.9, ease: "easeInOut" }}
                    className="inline-block text-primary"
                  >
                    ❤
                  </motion.span>{" "}
                  Aditi
                </motion.p>

                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.8 }}
                  transition={{ duration: 1, delay: d("rule"), ease }}
                  className="gold-rule mx-auto my-4 w-24 origin-center sm:my-5"
                />

                <motion.p
                  {...rise(d("body"))}
                  className="font-serif text-sm leading-relaxed text-foreground/80"
                >
                  From little moments to a lifetime of togetherness, a beautiful new chapter is
                  about to unfold and we can&apos;t imagine celebrating it without our favourite
                  people, so come share the love, laughter and happiness as {WEDDING.groomShort} and{" "}
                  {WEDDING.brideShort} begin their journey together
                </motion.p>

                <motion.p
                  {...rise(d("date"))}
                  className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-primary sm:mt-4 sm:tracking-[0.32em]"
                >
                  {WEDDING.dateLabel}
                </motion.p>

                <motion.button
                  {...rise(d("cta"))}
                  onClick={reveal}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative mt-4 w-full overflow-hidden rounded-full px-8 py-3 font-sans text-[0.7rem] uppercase tracking-[0.3em] text-primary-foreground sm:mt-6 sm:py-4"
                  style={{ background: "var(--gradient-royal)", boxShadow: "var(--shadow-glow)" }}
                >
                  <span className="relative z-10">VIEW WEDDING INVITATION</span>
                  <span className="shimmer absolute inset-0 opacity-60" />
                  <motion.span
                    aria-hidden
                    animate={{ opacity: [0.25, 0.7, 0.25] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-gold/60"
                  />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
