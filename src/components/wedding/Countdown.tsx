import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Section, SectionHeading } from "./Section";
import { WEDDING } from "@/lib/wedding";

const units = [
  { label: "Days", value: 86_400_000 },
  { label: "Hours", value: 3_600_000 },
  { label: "Minutes", value: 60_000 },
  { label: "Seconds", value: 1_000 },
];

export function Countdown() {
  const [now, setNow] = useState(0);
  const target = new Date(WEDDING.dateISO).getTime();
  const remaining = Math.max(target - now, 0);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <Section id="countdown" className="py-20 sm:py-24">
      <SectionHeading
        eyebrow="The auspicious day"
        title="Counting Down to Forever"
        subtitle="Until the wedding ceremony begins · 7:00 PM"
      />

      {remaining > 0 ? (
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {units.map((unit, index) => {
            const value = Math.floor(remaining / unit.value) % (index === 0 ? Infinity : 60);

            return (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="glass-card rounded-2xl px-4 py-6 text-center sm:py-8"
              >
                <p className="font-display text-4xl font-light gold-text sm:text-5xl">
                  {String(value).padStart(2, "0")}
                </p>
                <p className="mt-2 font-sans text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground">
                  {unit.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <p className="text-center font-display text-2xl text-gold">Today is the day!</p>
      )}
    </Section>
  );
}
