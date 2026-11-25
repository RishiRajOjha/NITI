import { useEffect, useState } from "react";
import { motion } from "motion/react";
import QRCode from "qrcode";
import { toast } from "sonner";
import { Copy, Gift, Heart, QrCode } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { EASE } from "./Ornaments";

const UPI_ID = "arunsojha2@ybl";
const UPI_PAYMENT_URI = `upi://pay?${new URLSearchParams({
  pa: UPI_ID,
  cu: "INR",
  tn: "Wedding blessing",
})}`;

export function Blessings() {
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

  return (
    <Section id="blessings" className="py-20 sm:py-24">
      <SectionHeading
        eyebrow="With love and gratitude"
        title="A Little Blessing"
        subtitle="Your love, blessings and presence mean the world to us. For those who have kindly asked, we have included a little way to share your good wishes—entirely at your discretion."
      />

      <motion.aside
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="glass-card relative mx-auto flex max-w-xl flex-col items-center overflow-hidden rounded-[2rem] border border-gold/30 p-6 text-center shadow-[0_20px_65px_color-mix(in_oklab,var(--gold)_10%,transparent)] sm:p-8"
      >
        <span className="shimmer absolute inset-x-0 top-0 h-px" />
        <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-gold/15" />
        <span className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full border border-gold/15" />

        <span className="relative grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <Gift size={21} />
        </span>
        <p className="relative mt-3 font-serif text-sm italic text-muted-foreground">
          Only if you wish; your presence is more than enough.
        </p>

        <div className="relative mt-6 rounded-3xl border border-gold/25 bg-white p-3 shadow-[0_12px_36px_rgba(70,30,20,0.12)]">
          {qrCode ? (
            <img
              src={qrCode}
              alt="Optional UPI link for sharing a wedding blessing"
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
          UPI ID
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
      </motion.aside>
    </Section>
  );
}
