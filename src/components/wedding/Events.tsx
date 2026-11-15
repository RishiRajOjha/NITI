import { motion } from "motion/react";
import { CalendarDays, Clock, Flower2, Heart, Music2, Sparkles } from "lucide-react";
import { EVENT_DAYS } from "@/lib/wedding";
import { EASE } from "./Ornaments";
import { Section, SectionHeading } from "./Section";

const eventIcons = [Sparkles, Flower2, Music2, Heart];

export function Events() {
  return (
    <Section id="events">
      <SectionHeading
        eyebrow="A celebration in three days"
        title="Wedding Festivities"
        subtitle="We look forward to celebrating these cherished traditions with you in Bikaner."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {EVENT_DAYS.map((day, dayIndex) => (
          <motion.article
            key={day.date}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: dayIndex * 0.1, ease: EASE }}
            className={`glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
              day.featured ? "border-gold/60" : ""
            }`}
          >
            <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-gold/15" />
            <span className="shimmer absolute inset-x-0 top-0 h-px" />
            <div className="relative z-10 flex min-h-24 items-center gap-4 rounded-2xl border border-gold/25 bg-gold/5 p-4">
              <motion.div
                whileHover={{ rotate: -6, scale: 1.05 }}
                className="grid h-[4.25rem] w-[4.25rem] shrink-0 place-items-center rounded-2xl border border-gold/40 bg-card/80"
              >
                <span className="text-center">
                  <span className="block font-display text-3xl leading-none text-gold">
                    {day.date.split(" ")[0]}
                  </span>
                  <span className="mt-1 block font-sans text-[0.58rem] uppercase tracking-[0.22em] text-muted-foreground">
                    DEC
                  </span>
                </span>
              </motion.div>
              <div className="min-w-0">
                <p className="font-sans text-[0.62rem] uppercase tracking-[0.24em] text-gold">
                  {day.day}
                </p>
                <h3 className="mt-1 flex items-center gap-1.5 font-serif text-base leading-snug text-foreground sm:text-lg">
                  <CalendarDays size={15} className="shrink-0 text-gold" />
                  <span>{day.date}</span>
                </h3>
              </div>
            </div>

            <ul className="relative z-10 mt-7 space-y-5">
              {day.items.map((item, eventIndex) => {
                const Icon = eventIcons[eventIndex % eventIcons.length]!;

                return (
                  <li key={item.name} className="flex gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-base leading-snug">{item.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-muted-foreground">
                        <Clock size={12} />
                        {item.time}
                      </p>
                      {item.note && (
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.article>
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Every function will be held at Sadul Club. Tap “Venue” for directions.
      </p>
    </Section>
  );
}
