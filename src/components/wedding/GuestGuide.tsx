import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Gift,
  MapPin,
  MousePointer2,
  ScrollText,
  Share2,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Section, SectionHeading } from "./Section";

const steps = [
  {
    title: "Open the invitation",
    text: "Tap “Open Invitation” on the welcome card to enter the celebration.",
    icon: MousePointer2,
    target: "home",
    action: "navigate",
    actionLabel: "Go to the welcome",
  },
  {
    title: "Explore the festivities",
    text: "Scroll down or use the menu to see the three-day function schedule.",
    icon: ScrollText,
    target: "events",
    action: "navigate",
    actionLabel: "See the schedule",
  },
  {
    title: "Find the venue",
    text: "In the Venue section, tap “Open in Maps” for directions to Sadul Club.",
    icon: MapPin,
    target: "venue",
    action: "navigate",
    actionLabel: "See the venue",
  },
  {
    title: "Save the date",
    text: "Add the celebrations to your calendar so the important timings are close at hand.",
    icon: CalendarPlus,
    target: "venue",
    action: "calendar",
    actionLabel: "Add to calendar",
  },
  {
    title: "Share with family",
    text: "Use the share button at the bottom of the page to pass along this invitation link.",
    icon: Share2,
    target: "home",
    action: "share",
    actionLabel: "Share invitation",
  },
  {
    title: "Find the family blessing",
    text: "If you have kindly asked, the blessings section includes a little way to share your good wishes. It is entirely optional.",
    icon: Gift,
    target: "blessings",
    action: "navigate",
    actionLabel: "View blessings",
  },
];

export function GuestGuide() {
  const [activeStep, setActiveStep] = useState(0);
  const step = steps[activeStep]!;
  const StepIcon = step.icon;

  const doStepAction = async () => {
    if (step.action === "calendar") {
      document.getElementById("add-to-calendar")?.click();
      return;
    }

    if (step.action === "share") {
      const shareData = {
        title: "Aditi & Nihar · Wedding Invitation",
        text: "Join us for the wedding celebrations in Bikaner.",
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return;
          toast.error("Could not share the invitation. Please try copying the link instead.");
          return;
        }
      }

      try {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Invitation link copied");
      } catch {
        toast.error("Could not copy the invitation link on this device.");
      }
      return;
    }

    document.getElementById(step.target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section id="guide">
      <SectionHeading
        eyebrow="A little help for guests"
        title="Your Invitation, Made Easy"
        subtitle="Follow the steps to explore the celebration, find your way, and share the joy."
      />

      <div className="glass-card relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-gold/30 p-6 shadow-[0_24px_80px_color-mix(in_oklab,var(--gold)_12%,transparent)] sm:p-10">
        <span className="shimmer absolute inset-x-0 top-0 h-px" />
        <div
          className="mb-8 grid grid-cols-6 gap-2"
          role="group"
          aria-label="Invitation guide steps"
        >
          {steps.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveStep(index)}
              aria-label={`Step ${index + 1}: ${item.title}`}
              aria-current={index === activeStep ? "step" : undefined}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index <= activeStep
                  ? "bg-gold shadow-[0_0_14px_color-mix(in_oklab,var(--gold)_65%,transparent)]"
                  : "bg-gold/20"
              }`}
            />
          ))}
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto grid aspect-square w-full max-w-[240px] place-items-center">
            <motion.span
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-dashed border-gold/40"
            />
            <motion.span
              aria-hidden
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute inset-8 rounded-full border border-gold/20"
            />
            <motion.div
              key={activeStep}
              initial={{ scale: 0.75, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
              className="relative grid h-28 w-28 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold shadow-[0_0_50px_color-mix(in_oklab,var(--gold)_20%,transparent)]"
            >
              <StepIcon size={40} strokeWidth={1.3} />
            </motion.div>
            <Sparkles
              aria-hidden
              className="absolute right-8 top-8 h-5 w-5 animate-pulse text-primary"
            />
          </div>

          <div className="min-w-0 text-center md:text-left">
            <p className="font-sans text-xs uppercase tracking-[0.34em] text-gold">
              Step {activeStep + 1} of {steps.length}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="mt-4 font-display text-3xl font-light sm:text-4xl">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:mx-0">
                  {step.text}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => void doStepAction()}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-xs uppercase tracking-[0.18em] text-primary-foreground"
                style={{ background: "var(--gradient-royal)", boxShadow: "var(--shadow-glow)" }}
              >
                {step.actionLabel}
                {step.action === "navigate" && <ArrowDown size={14} />}
              </motion.button>
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
                aria-label="Previous step"
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                disabled={activeStep === steps.length - 1}
                onClick={() => setActiveStep((current) => Math.min(steps.length - 1, current + 1))}
                aria-label="Next step"
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
