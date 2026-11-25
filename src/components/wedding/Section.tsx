import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Divider, EASE, Halo, Mandala } from "./Ornaments";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <motion.header
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className="relative mx-auto mb-10 max-w-2xl text-center sm:mb-16"
    >
      <Mandala
        position="absolute"
        className="left-1/2 top-1/2 -z-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-25"
      />

      {eyebrow && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative font-sans text-[0.68rem] uppercase tracking-[0.42em] text-muted-foreground"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
          show: { opacity: 1, y: 0, filter: "blur(0px)" },
        }}
        transition={{ duration: 1, delay: 0.1, ease: EASE }}
        className="relative mt-4 text-4xl font-light tracking-tight text-foreground sm:text-5xl"
      >
        {title}
      </motion.h2>

      <Divider className="relative mt-5" />

      {subtitle && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="relative mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}

export function Section({
  id,
  children,
  className = "",
  halo = true,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  halo?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative z-10 scroll-mt-24 overflow-hidden px-5 py-14 sm:px-8 sm:py-24 lg:py-32 ${className}`}
    >
      {halo && <Halo className="left-1/2 top-0 h-[46vmin] w-[46vmin] -translate-x-1/2" />}
      <div className="relative mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
