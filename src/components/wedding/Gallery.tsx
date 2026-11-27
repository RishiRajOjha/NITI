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
import photo1 from "@/assets/memory-01.jpg";
import photo2 from "@/assets/memory-02.jpg";
import photo3 from "@/assets/memory-03.jpg";
import photo4 from "@/assets/memory-04.jpg";
import photo5 from "@/assets/memory-05.jpg";
import photo6 from "@/assets/memory-06.jpg";
import photo7 from "@/assets/memory-07.jpg";

const IMAGES = [
  { src: photo1, alt: "Aditi and Nihar sharing a quiet moment outdoors" },
  { src: photo2, alt: "Aditi and Nihar celebrating with family" },
  { src: photo3, alt: "Aditi and Nihar together by an arched doorway" },
  { src: photo4, alt: "Aditi and Nihar enjoying an evening together" },
  { src: photo5, alt: "Aditi and Nihar dressed for a celebration" },
  { src: photo6, alt: "Aditi and Nihar standing together outdoors" },
  { src: photo7, alt: "Aditi and Nihar in festive pink attire" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const handleCarouselApi = useCallback((api: CarouselApi) => setCarouselApi(api), []);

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
        eyebrow="The story so far"
        title="Our Moments"
        subtitle="A little glimpse into the moments, smiles and memories that brought them here"
      />

      <Carousel
        opts={{ align: "start", loop: true }}
        setApi={handleCarouselApi}
        className="mx-auto max-w-2xl"
      >
        <CarouselContent className="ml-0">
          {IMAGES.map((img, i) => (
            <CarouselItem key={img.alt} aria-label={img.alt} className="basis-full pl-0">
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
                  className="h-[min(70vh,620px)] w-full object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                />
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
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => carouselApi?.scrollNext()}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-card/70 text-gold transition-colors hover:bg-gold/10"
          >
            <ArrowRight size={17} />
          </button>
        </div>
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
