import { motion } from "motion/react";
import { CalendarPlus, MapPin, Navigation } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { EASE, Filigree } from "./Ornaments";
import { VENUES, WEDDING } from "@/lib/wedding";
import venuePhoto from "@/assets/sadul-club-venue.jpg";

function addToCalendar() {
  const venue = VENUES[0]!;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `SUMMARY:${WEDDING.brideShort} & ${WEDDING.groomShort} · Wedding Celebrations`,
    "DTSTART;TZID=Asia/Kolkata:20261212T173000",
    "DTEND;TZID=Asia/Kolkata:20261213T033000",
    `LOCATION:${venue.place}, ${venue.address}`,
    "DESCRIPTION:Join us for the wedding celebrations of Aditi and Nihar in Bikaner\\nBaraat and Dwar Puja: 5:30 PM · Wedding: 7:00 PM · Wedding feast: 7:30 PM · Late-night rites continue until 3:30 AM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "aditi-nihar-wedding.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function Venue() {
  return (
    <Section id="venue">
      <SectionHeading
        eyebrow="Where to find us"
        title="Our Venue"
        subtitle="All wedding functions will take place at Sadul Club in Bikaner"
      />

      <div className="mx-auto grid max-w-3xl gap-7">
        {VENUES.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 46, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: i * 0.1, ease: EASE }}
            whileHover={{ y: -8 }}
            className="glass-card luxe-hover hover:luxe-hover-on group relative overflow-hidden rounded-[2rem]"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <motion.img
                src={venuePhoto}
                alt="Sadul Club in Bikaner, Rajasthan"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EASE }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <Filigree />
              <span className="shimmer absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative min-w-0">
                <span className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                  Bikaner · Rajasthan
                </span>
                <motion.span
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold"
                >
                  <MapPin size={18} />
                </motion.span>
                <p className="mt-3 font-serif text-base text-foreground/85">{v.address}</p>
              </div>
              <div className="relative flex shrink-0 flex-col gap-3 sm:min-w-48">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-3 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-foreground transition-all duration-500 hover:bg-gold/10 hover:tracking-[0.24em]"
                >
                  <Navigation size={14} /> Open in Maps
                </a>
                <button
                  id="add-to-calendar"
                  type="button"
                  onClick={addToCalendar}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-[1.03]"
                  style={{
                    background: "var(--gradient-royal)",
                    boxShadow: "var(--shadow-glow)",
                  }}
                >
                  <CalendarPlus size={14} /> Add to Calendar
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
