import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import photo1 from "@/assets/couple-01.jpeg";
import photo2 from "@/assets/couple-02.jpeg";
import photo3 from "@/assets/couple-03.jpeg";
import photo4 from "@/assets/couple-04.jpeg";
import photo5 from "@/assets/couple-05.jpeg";
import photo6 from "@/assets/couple-06.jpeg";
import photo7 from "@/assets/couple-07.jpeg";
import photo8 from "@/assets/couple-08.jpeg";
import photo9 from "@/assets/couple-09.jpeg";
import photo10 from "@/assets/couple-10.jpeg";
import photo11 from "@/assets/couple-11.jpeg";
import photo12 from "@/assets/couple-12.jpeg";

const IMAGES = [
  { src: photo1, alt: "Aditi and Nihar sharing a relaxed sunset moment", h: "h-[420px]" },
  { src: photo2, alt: "Aditi and Nihar dressed for a wedding celebration", h: "h-[420px]" },
  { src: photo3, alt: "Aditi and Nihar celebrating with family", h: "h-[380px]" },
  { src: photo4, alt: "Aditi and Nihar together at golden hour", h: "h-[420px]" },
  { src: photo5, alt: "Aditi and Nihar smiling together outdoors", h: "h-[400px]" },
  { src: photo6, alt: "Aditi and Nihar beneath festive lights", h: "h-[420px]" },
  { src: photo7, alt: "A collage of memories of Aditi and Nihar", h: "h-[480px]" },
  { src: photo8, alt: "Aditi and Nihar sharing a candid mirror selfie", h: "h-[420px]" },
  { src: photo9, alt: "Aditi and Nihar silhouetted against the evening sky", h: "h-[420px]" },
  { src: photo10, alt: "Aditi and Nihar in elegant black evening outfits", h: "h-[420px]" },
  { src: photo11, alt: "Aditi and Nihar together in a sunlit garden", h: "h-[420px]" },
  { src: photo12, alt: "Aditi and Nihar sharing a quiet moment", h: "h-[420px]" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => (current! + 1) % IMAGES.length);
      if (event.key === "ArrowLeft")
        setActive((current) => (current! - 1 + IMAGES.length) % IMAGES.length);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [active]);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Little pieces of our story"
        title="Our Moments"
        subtitle="A little look at the moments that brought us here. Tap any photo to see it up close."
      />

      <div className="mb-8 flex justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/5 px-5 py-2 font-sans text-[0.65rem] uppercase tracking-[0.24em] text-gold"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          {IMAGES.length} favourite moments
        </motion.span>
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {IMAGES.map((img, i) => (
          <motion.button
            key={img.alt}
            initial={{ opacity: 0, y: 46, scale: 0.94, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            onClick={() => setActive(i)}
            className="group luxe-hover hover:luxe-hover-on relative block w-full overflow-hidden rounded-3xl border border-gold/25"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`w-full ${img.h} object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110`}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute bottom-4 left-4 translate-y-2 font-serif text-sm text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              Aditi & Nihar
            </span>
            <span className="absolute right-4 top-4 grid h-9 w-9 scale-75 place-items-center rounded-full border border-white/60 bg-black/20 text-xs text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="shimmer pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-40" />
            <span className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-dashed border-gold/0 transition-colors duration-500 group-hover:border-gold/50" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[80] grid place-items-center bg-foreground/80 p-5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold"
            >
              <X size={18} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((active - 1 + IMAGES.length) % IMAGES.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-background/70 text-gold backdrop-blur sm:left-8"
            >
              <ArrowLeft size={18} />
            </button>
            <motion.div
              key={active}
              initial={{ scale: 0.94, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[88vh] max-w-[min(80vw,900px)] flex-col items-center"
            >
              <img
                src={IMAGES[active]!.src}
                alt={IMAGES[active]!.alt}
                className="max-h-[78vh] max-w-full rounded-2xl border border-gold/30 object-contain shadow-2xl"
              />
              <p className="mt-4 text-center font-serif text-sm text-white/90">
                {IMAGES[active]!.alt}
              </p>
              <p className="mt-1 font-sans text-[0.62rem] uppercase tracking-[0.24em] text-gold">
                {active + 1} / {IMAGES.length}
              </p>
            </motion.div>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((active + 1) % IMAGES.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-background/70 text-gold backdrop-blur sm:right-8"
            >
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
