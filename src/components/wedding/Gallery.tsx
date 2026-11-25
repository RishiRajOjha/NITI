import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import photo1 from "@/assets/couple-01.jpeg";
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
  { src: photo6, alt: "Aditi and Nihar beneath festive lights", h: "h-[420px]" },
  { src: photo10, alt: "Aditi and Nihar in elegant black evening outfits", h: "h-[420px]" },
  { src: photo3, alt: "Aditi and Nihar celebrating with family", h: "h-[380px]" },
  { src: photo8, alt: "Aditi and Nihar sharing a candid mirror selfie", h: "h-[420px]" },
  { src: photo12, alt: "Aditi and Nihar sharing a quiet moment", h: "h-[420px]" },
  { src: photo4, alt: "Aditi and Nihar together at golden hour", h: "h-[420px]" },
  { src: photo9, alt: "Aditi and Nihar silhouetted against the evening sky", h: "h-[420px]" },
  { src: photo7, alt: "A collage of memories of Aditi and Nihar", h: "h-[480px]" },
  { src: photo5, alt: "Aditi and Nihar smiling together outdoors", h: "h-[400px]" },
  { src: photo11, alt: "Aditi and Nihar together in a sunlit garden", h: "h-[420px]" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activePhoto, setActivePhoto] = useState(0);
  const handleCarouselApi = useCallback((api: CarouselApi) => setCarouselApi(api), []);

  useEffect(() => {
    if (!carouselApi) return;

    const updateActivePhoto = () => setActivePhoto(carouselApi.selectedScrollSnap());
    updateActivePhoto();
    carouselApi.on("select", updateActivePhoto);
    carouselApi.on("reInit", updateActivePhoto);

    return () => {
      carouselApi.off("select", updateActivePhoto);
      carouselApi.off("reInit", updateActivePhoto);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (active === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (active + 1) % IMAGES.length;
        setActive(next);
        carouselApi?.scrollTo(next);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const previous = (active - 1 + IMAGES.length) % IMAGES.length;
        setActive(previous);
        carouselApi?.scrollTo(previous);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [active, carouselApi]);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Little pieces of our story"
        title="Our Moments"
        subtitle="Swipe through our favourite moments. Tap a photo to see it up close."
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

      <Carousel
        opts={{ align: "start", loop: true }}
        setApi={handleCarouselApi}
        className="mx-auto max-w-2xl"
      >
        <CarouselContent className="ml-0">
          {IMAGES.map((img, i) => (
            <CarouselItem
              key={img.alt}
              aria-label={`Photo ${i + 1} of ${IMAGES.length}: ${img.alt}`}
              className="basis-full pl-0"
            >
              <motion.button
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onClick={() => setActive(i)}
                className="group luxe-hover hover:luxe-hover-on relative mx-auto block w-full max-w-lg overflow-hidden rounded-[1.8rem] border border-gold/30 shadow-[0_22px_60px_color-mix(in_oklab,var(--maroon)_14%,transparent)]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full ${img.h} object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#35121c]/65 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 text-left">
                  <span className="block font-display text-xl text-white sm:text-2xl">
                    Aditi & Nihar
                  </span>
                  <span className="mt-1 block font-sans text-[0.58rem] uppercase tracking-[0.22em] text-white/80">
                    Moment {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="shimmer pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-40" />
                <span className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-dashed border-gold/0 transition-colors duration-500 group-hover:border-gold/50" />
              </motion.button>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => carouselApi?.scrollPrev()}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-card/70 text-gold transition-colors hover:bg-gold/10"
          >
            <ArrowLeft size={17} />
          </button>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="min-w-16 text-center font-sans text-xs uppercase tracking-[0.22em] text-muted-foreground"
          >
            {String(activePhoto + 1).padStart(2, "0")} / {String(IMAGES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => carouselApi?.scrollNext()}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-card/70 text-gold transition-colors hover:bg-gold/10"
          >
            <ArrowRight size={17} />
          </button>
        </div>
        <p className="mt-3 text-center font-sans text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
          Swipe or use the arrows to browse
        </p>
      </Carousel>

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
                const previous = (active - 1 + IMAGES.length) % IMAGES.length;
                setActive(previous);
                carouselApi?.scrollTo(previous);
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
                const next = (active + 1) % IMAGES.length;
                setActive(next);
                carouselApi?.scrollTo(next);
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
