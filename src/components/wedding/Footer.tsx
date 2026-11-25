import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { WEDDING } from "@/lib/wedding";
import { EASE, Halo, Mandala } from "./Ornaments";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-gold/25 px-6 py-20 text-center">
      <Halo className="left-1/2 top-1/2 h-[40vmin] w-[40vmin] -translate-x-1/2 -translate-y-1/2" />
      <Mandala
        position="absolute"
        className="left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 opacity-20"
      />

      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative mx-auto max-w-2xl"
      >
        <motion.span
          animate={{ rotate: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="inline-block text-gold"
        >
          ❖
        </motion.span>
        <p className="mt-6 font-display text-3xl font-light gold-text">
          Thank you for being part of our celebration.
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
          className="gold-rule mx-auto my-8 w-32 origin-center opacity-60"
        />
        <p className="flex flex-wrap items-center justify-center gap-2 font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Made with
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Heart size={13} className="fill-primary text-primary" />
          </motion.span>
          for {WEDDING.brand}
        </p>
        <p className="mt-4 font-serif text-sm text-muted-foreground">
          {WEDDING.bride} & {WEDDING.groom}
        </p>
        <p className="mt-2 font-sans text-xs text-muted-foreground">{WEDDING.venue}</p>
      </motion.div>
    </footer>
  );
}
