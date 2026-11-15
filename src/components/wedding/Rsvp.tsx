import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import QRCode from "qrcode";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { Copy, Gift, Heart, QrCode, Send } from "lucide-react";
import { z } from "zod";
import { Section, SectionHeading } from "./Section";

const UPI_ID = "arunsojha2@ybl";
const UPI_PAYMENT_URI = `upi://pay?${new URLSearchParams({
  pa: UPI_ID,
  cu: "INR",
  tn: "Wedding blessing",
})}`;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  guests: z.coerce.number().int().min(1, "At least 1 guest").max(20, "Max 20 guests"),
  attending: z.enum(["yes", "no"]),
  message: z.string().trim().max(500, "Message is too long").optional(),
});

export function Rsvp() {
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [qrError, setQrError] = useState(false);

  useEffect(() => {
    let disposed = false;

    QRCode.toDataURL(UPI_PAYMENT_URI, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 240,
      color: { dark: "#5b1d2b", light: "#ffffff" },
    })
      .then((dataUrl) => {
        if (!disposed) setQrCode(dataUrl);
      })
      .catch((error: unknown) => {
        console.error("Could not generate the wedding blessing UPI QR code.", error);
        if (!disposed) setQrError(true);
      });

    return () => {
      disposed = true;
    };
  }, []);

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      toast.success("UPI ID copied");
    } catch (error) {
      console.error("Could not copy the wedding UPI ID.", error);
      toast.error("Could not copy the UPI ID on this device.");
    }
  };

  const celebrate = () => {
    const colors = ["#c9a227", "#7c1f2b", "#1f6b52", "#f2c9d1"];
    confetti({ particleCount: 90, spread: 75, origin: { y: 0.7 }, colors });
    setTimeout(() => confetti({ particleCount: 60, spread: 100, origin: { y: 0.6 }, colors }), 300);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      guests: fd.get("guests"),
      attending,
      message: fd.get("message") ?? "",
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }

    setErrors({});
    setDone(true);
    if (parsed.data.attending === "yes") celebrate();
    toast.success(
      parsed.data.attending === "yes"
        ? "Thank you! We can't wait to celebrate with you."
        : "Thank you for letting us know — you'll be missed.",
    );
  };

  const field =
    "w-full rounded-2xl border border-gold/30 bg-background/60 px-5 py-3.5 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold";

  return (
    <Section id="rsvp">
      <SectionHeading
        eyebrow="Kindly respond"
        title="RSVP"
        subtitle="Please let the family know if you can join us. This preview does not send RSVP responses."
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-stretch"
      >
        <aside className="glass-card relative flex flex-col items-center overflow-hidden rounded-[2rem] border border-gold/30 p-6 text-center shadow-[0_20px_65px_color-mix(in_oklab,var(--gold)_10%,transparent)] sm:p-8">
          <span className="shimmer absolute inset-x-0 top-0 h-px" />
          <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-gold/15" />
          <span className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full border border-gold/15" />

          <span className="relative grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
            <Gift size={21} />
          </span>
          <p className="relative mt-5 font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold">
            A little blessing
          </p>
          <h3 className="relative mt-2 font-display text-3xl font-light sm:text-4xl">
            Share Your Blessings
          </h3>
          <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Your presence is the greatest gift. If you wish, you can send us a wedding blessing
            using any UPI app. There is no fixed amount.
          </p>

          <div className="relative mt-6 rounded-3xl border border-gold/25 bg-white p-3 shadow-[0_12px_36px_rgba(70,30,20,0.12)]">
            {qrCode ? (
              <img
                src={qrCode}
                alt="Scan to open a UPI payment for a wedding blessing"
                width={240}
                height={240}
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
            ) : qrError ? (
              <div className="grid h-52 w-52 place-items-center px-5 text-sm text-muted-foreground sm:h-60 sm:w-60">
                QR code unavailable. You can use the UPI ID below instead.
              </div>
            ) : (
              <div
                role="status"
                aria-label="Creating UPI QR code"
                className="grid h-52 w-52 place-items-center text-gold sm:h-60 sm:w-60"
              >
                <QrCode size={36} className="animate-pulse" />
              </div>
            )}
          </div>

          <p className="relative mt-5 font-sans text-[0.58rem] uppercase tracking-[0.24em] text-muted-foreground">
            Or use this UPI ID
          </p>
          <div className="relative mt-2 flex items-center gap-2 rounded-full border border-gold/30 bg-background/60 py-1 pl-4 pr-1">
            <span className="font-sans text-sm text-foreground">{UPI_ID}</span>
            <button
              type="button"
              onClick={() => void copyUpiId()}
              aria-label="Copy UPI ID"
              className="grid h-9 w-9 place-items-center rounded-full text-gold transition-colors hover:bg-gold/10"
            >
              <Copy size={15} />
            </button>
          </div>

          <a
            href={UPI_PAYMENT_URI}
            className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-gold/10"
          >
            <Heart size={14} className="text-primary" />
            Open in a UPI app
          </a>
        </aside>

        <div className="glass-card rounded-[2rem] border border-gold/30 p-6 sm:p-8">
          {done ? (
            <div className="grid min-h-full content-center py-10 text-center">
              <h3 className="text-3xl font-light gold-text">Your response is noted</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                Your response is noted on this device. Please confirm directly with the family.
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="mt-8 rounded-full border border-gold/50 px-7 py-3 font-sans text-[0.66rem] uppercase tracking-[0.24em] transition-colors hover:bg-gold/10"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  maxLength={80}
                  className={field}
                  placeholder="Your full name"
                />
                {errors["name"] && (
                  <p className="mt-2 text-xs text-destructive">{errors["name"]}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs uppercase tracking-[0.24em] text-muted-foreground"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    maxLength={20}
                    className={field}
                    placeholder="+91 "
                  />
                  {errors["phone"] && (
                    <p className="mt-2 text-xs text-destructive">{errors["phone"]}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="guests"
                    className="mb-2 block text-xs uppercase tracking-[0.24em] text-muted-foreground"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={20}
                    defaultValue={1}
                    className={field}
                  />
                  {errors["guests"] && (
                    <p className="mt-2 text-xs text-destructive">{errors["guests"]}</p>
                  )}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Attending?
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAttending(v)}
                      className={`rounded-2xl border px-5 py-3.5 font-sans text-[0.7rem] uppercase tracking-[0.24em] transition-all ${
                        attending === v
                          ? "border-gold bg-gold/15 text-foreground"
                          : "border-gold/25 text-muted-foreground hover:border-gold/50"
                      }`}
                    >
                      {v === "yes" ? "Joyfully Yes" : "Regretfully No"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={500}
                  className={field}
                  placeholder="A blessing or a note for the couple"
                />
                {errors["message"] && (
                  <p className="mt-2 text-xs text-destructive">{errors["message"]}</p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-primary-foreground transition-transform hover:scale-[1.02]"
                style={{ background: "var(--gradient-royal)", boxShadow: "var(--shadow-glow)" }}
              >
                <Send size={14} /> Record Response
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </Section>
  );
}
