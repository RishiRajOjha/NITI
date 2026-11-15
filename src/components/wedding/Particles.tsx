import { useEffect, useMemo, useState } from "react";

/** Client-only mount guard: randomised particles would mismatch SSR HTML. */
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

const PETAL_COLORS = [
  "oklch(0.83 0.06 10)",
  "oklch(0.74 0.12 82)",
  "oklch(0.66 0.14 30)",
  "oklch(0.88 0.05 90)",
];

export function Petals({ count = 18 }: { count?: number }) {
  const mounted = useMounted();
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 12,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
        drift: `${(Math.random() - 0.5) * 220}px`,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
      })),
    [count],
  );

  if (!mounted) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.7,
            background: p.color,
            borderRadius: "60% 20% 60% 20%",
            opacity: 0.5,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ["--drift" as string]: p.drift,
          }}
        />
      ))}
    </div>
  );
}

export function Fireflies({ count = 22 }: { count?: number }) {
  const mounted = useMounted();
  const flies = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 6 + Math.random() * 8,
        delay: -Math.random() * 10,
        fx: `${(Math.random() - 0.5) * 120}px`,
        fy: `${(Math.random() - 0.5) * 120}px`,
      })),
    [count],
  );

  if (!mounted) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {flies.map((f) => (
        <span
          key={f.id}
          className="firefly absolute rounded-full bg-gold"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            boxShadow: "0 0 12px 3px color-mix(in oklab, var(--gold) 65%, transparent)",
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--fx" as string]: f.fx,
            ["--fy" as string]: f.fy,
          }}
        />
      ))}
    </div>
  );
}