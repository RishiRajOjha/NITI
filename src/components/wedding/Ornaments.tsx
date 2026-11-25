import { motion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Soft gold bloom placed behind a section for depth. */
export function Halo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`halo pointer-events-none absolute -z-0 rounded-full ${className}`}
    />
  );
}

/** Rotating dashed mandala rings — the site's signature ornament. */
export function Mandala({
  className = "",
  position = "relative",
}: {
  className?: string;
  position?: "absolute" | "relative";
}) {
  return (
    <span aria-hidden className={`pointer-events-none ${position} block ${className}`}>
      <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-gold/50" />
      <span className="spin-slow-reverse absolute inset-[16%] rounded-full border border-gold/30" />
      <span className="spin-slow absolute inset-[34%] rounded-full border border-dotted border-primary/30" />
    </span>
  );
}

/** Animated divider: two rules drawing outward from a diamond. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 0.9, ease: EASE }}
        className="h-px w-16 origin-right bg-gradient-to-r from-[#8c3442] to-gold opacity-80"
      />
      <motion.span
        variants={{
          hidden: { opacity: 0, rotate: -90, scale: 0.4 },
          show: { opacity: 1, rotate: 0, scale: 1 },
        }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        className="text-primary"
      >
        ❖
      </motion.span>
      <motion.span
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 0.9, ease: EASE }}
        className="h-px w-16 origin-left bg-gradient-to-r from-gold to-[#356c58] opacity-80"
      />
    </motion.div>
  );
}

/** Corner filigree brackets for cards. */
export function Filigree() {
  return (
    <>
      {[
        "left-3 top-3",
        "right-3 top-3 rotate-90",
        "right-3 bottom-3 rotate-180",
        "left-3 bottom-3 -rotate-90",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden
          className={`pointer-events-none absolute ${pos} h-7 w-7 rounded-tl-2xl border-l border-t border-gold/45`}
        />
      ))}
    </>
  );
}

/** Reveal preset: blurred rise into place. */
export const rise = (delay = 0, y = 26) => ({
  initial: { opacity: 0, y, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.9, delay, ease: EASE },
});
