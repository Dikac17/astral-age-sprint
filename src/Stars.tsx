import React, { useMemo } from "react";

/** Deterministic pseudo-random starfield (seeded LCG — same stars every render). */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STAR_COLORS = ["#FFFFFF", "#FFE9F5", "#C9A7FF", "#FFD97A", "#7FE7FF"];

export const Starfield: React.FC<{
  seed: number;
  count?: number;
  width?: number;
  height?: number;
  drift?: number; // px of slow horizontal drift at progress 1
  progress?: number; // 0..1 within the shot
}> = ({ seed, count = 160, width = 1080, height = 1920, drift = 0, progress = 0 }) => {
  const stars = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, i) => {
      const r = rand();
      const size = r < 0.06 ? 5 : r < 0.22 ? 3.5 : r < 0.55 ? 2.5 : 1.6;
      return {
        key: i,
        x: rand() * width,
        y: rand() * height,
        size,
        color: STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)],
        opacity: 0.45 + rand() * 0.55,
        twinkle: 0.75 + rand() * 0.5,
      };
    });
  }, [seed, count, width, height]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {stars.map((s) => (
        <div
          key={s.key}
          style={{
            position: "absolute",
            left: s.x + drift * progress,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            backgroundColor: s.color,
            opacity: s.opacity * s.twinkle,
            boxShadow: `0 0 ${s.size * 2.5}px ${s.color}`,
          }}
        />
      ))}
    </div>
  );
};

/** Soft nebula cloud made of layered radial gradients (no filters — soft stops only). */
export const Nebula: React.FC<{
  colors: string[]; // rgba stops, e.g. ["rgba(255,158,207,0.55)", ...]
  positions: { x: number; y: number; r: number }[];
}> = ({ colors, positions }) => {
  const background = positions
    .map(
      (p, i) =>
        `radial-gradient(circle ${p.r}px at ${p.x}px ${p.y}px, ${colors[i % colors.length]} 0%, rgba(0,0,0,0) 70%)`
    )
    .join(", ");
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background,
      }}
    />
  );
};

export const NEBULA_PINK = "rgba(255,158,207,0.50)";
export const NEBULA_VIOLET = "rgba(178,132,255,0.55)";
export const NEBULA_GOLD = "rgba(255,217,122,0.38)";
export const NEBULA_CYAN = "rgba(127,231,255,0.34)";
export const NEBULA_ROSE = "rgba(255,120,170,0.42)";
