import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Download, Music, Share2, VolumeX } from "lucide-react";
import { toast } from "sonner";
import { WEDDING } from "@/lib/wedding";

/** Soft, looping instrumental motif generated with the Web Audio API. */
function useAmbientMusic() {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    gainRef.current?.gain.setTargetAtTime(0, ctxRef.current?.currentTime ?? 0, 0.3);
  };

  const start = () => {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = ctxRef.current ?? new Ctor();
    ctxRef.current = ctx;
    void ctx.resume();

    if (!gainRef.current) {
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      gainRef.current = master;
    }
    gainRef.current.gain.setTargetAtTime(0.09, ctx.currentTime, 0.4);

    // Raga-inspired pentatonic phrase (Bhoopali-like)
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    let step = 0;

    const play = () => {
      const now = ctx.currentTime;
      const freq = scale[Math.floor(Math.random() * scale.length)] ?? 329.63;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.6, now + 0.12);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
      osc.connect(env).connect(gainRef.current!);
      osc.start(now);
      osc.stop(now + 2);

      // gentle drone every 4 notes
      if (step % 4 === 0) {
        const drone = ctx.createOscillator();
        const dEnv = ctx.createGain();
        drone.type = "sine";
        drone.frequency.setValueAtTime(130.81, now);
        dEnv.gain.setValueAtTime(0.0001, now);
        dEnv.gain.exponentialRampToValueAtTime(0.25, now + 0.5);
        dEnv.gain.exponentialRampToValueAtTime(0.0001, now + 4);
        drone.connect(dEnv).connect(gainRef.current!);
        drone.start(now);
        drone.stop(now + 4.2);
      }
      step += 1;
    };

    play();
    timerRef.current = window.setInterval(play, 900);
  };

  useEffect(() => () => stop(), []);

  return { start, stop };
}

export function FloatingActions() {
  const [playing, setPlaying] = useState(false);
  const { start, stop } = useAmbientMusic();

  const toggleMusic = () => {
    if (playing) {
      stop();
      setPlaying(false);
    } else {
      start();
      setPlaying(true);
    }
  };

  const share = async () => {
    const data = {
      title: `${WEDDING.bride} & ${WEDDING.groom}`,
      text: "You're invited to our wedding celebrations — NiTi Wedding.",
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

  return (
    <div className="no-print fixed bottom-5 right-5 z-[60] flex flex-col gap-3">
      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        onClick={toggleMusic}
        aria-label={playing ? "Mute music" : "Play music"}
        className={btn}
      >
        {playing ? <Music size={18} className="animate-pulse" /> : <VolumeX size={18} />}
      </motion.button>

      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        onClick={share}
        aria-label="Share invitation"
        className={btn}
      >
        <Share2 size={18} />
      </motion.button>

      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => window.print()}
        aria-label="Download invitation as PDF"
        className={btn}
      >
        <Download size={18} />
      </motion.button>
    </div>
  );
}
