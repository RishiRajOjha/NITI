import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, MoreVertical, Share2, X } from "lucide-react";
import { toast } from "sonner";
import { WEDDING } from "@/lib/wedding";

export function FloatingActions() {
  const [showMobileActions, setShowMobileActions] = useState(false);
  const [mobileActionsOpen, setMobileActionsOpen] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const visible = window.scrollY >= window.innerHeight * 0.85;
      setShowMobileActions(visible);
      if (!visible) setMobileActionsOpen(false);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const share = async () => {
    const data = {
      title: `${WEDDING.bride} & ${WEDDING.groom}`,
      text: "You're invited to our wedding celebrations — NiTi Ki Shaadi",
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        /* dismissed */
      }
    }
    await navigator.clipboard.writeText(data.url);
    toast.success("Invitation link copied");
  };

  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-gold/45 bg-card/80 text-gold shadow-lg backdrop-blur-md transition-transform hover:scale-110";

  const actionButtons = () => (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        onClick={share}
        aria-label="Share invitation"
        className={btn}
      >
        <Share2 size={18} />
      </motion.button>

      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        onClick={() => window.print()}
        aria-label="Download invitation as PDF"
        className={btn}
      >
        <Download size={18} />
      </motion.button>
    </>
  );

  return (
    <div className="no-print fixed bottom-5 right-5 z-[60]">
      <div className="hidden flex-col gap-3 sm:flex">{actionButtons()}</div>

      <div
        className={`flex flex-col items-end gap-3 transition-opacity duration-300 sm:hidden ${
          showMobileActions ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {mobileActionsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="flex flex-col gap-3"
          >
            {actionButtons()}
          </motion.div>
        )}
        <button
          type="button"
          aria-expanded={mobileActionsOpen}
          aria-label={mobileActionsOpen ? "Hide invitation actions" : "Show invitation actions"}
          onClick={() => setMobileActionsOpen((open) => !open)}
          className={btn}
        >
          {mobileActionsOpen ? <X size={18} /> : <MoreVertical size={18} />}
        </button>
      </div>
    </div>
  );
}
