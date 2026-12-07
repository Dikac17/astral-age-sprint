import React from "react";
import { Composition, interpolate, useCurrentFrame } from "remotion";
import { Nebula, Starfield, NEBULA_PINK, NEBULA_VIOLET, NEBULA_GOLD, NEBULA_CYAN, NEBULA_ROSE } from "./Stars";
import { Traveller } from "./Traveller";

const W = 1080;
const H = 1920;
const FPS = 30;
const SHOT_FRAMES = 225; // 7.5s per shot, 8 shots = 60s
const DURATION = 1800;

const BG = "linear-gradient(180deg, #0B0620 0%, #1B0F45 42%, #3A1B63 68%, #12082B 100%)";

const titleStyle: React.CSSProperties = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  color: "#FFE9A8",
  letterSpacing: 14,
  fontWeight: 700,
  textAlign: "center",
};

const subStyle: React.CSSProperties = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  color: "#E8D9FF",
  letterSpacing: 6,
  textAlign: "center",
};

/** Glowing mandala sigil: concentric rings, petals, eight-point star. Pure SVG, 2D rotate only. */
const Mandala: React.FC<{ size: number; rotation: number; opacity?: number }> = ({
  size,
  rotation,
  opacity = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{ opacity, transform: `rotate(${rotation}deg)` }}>
    <defs>
      <radialGradient id="mandalaGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#FFD97A" stopOpacity="0.55" />
        <stop offset="55%" stopColor="#C9A7FF" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#C9A7FF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="200" cy="200" r="198" fill="url(#mandalaGlow)" />
    <g fill="none" stroke="#FFD97A" strokeWidth="2.5">
      <circle cx="200" cy="200" r="188" strokeOpacity="0.9" />
      <circle cx="200" cy="200" r="150" strokeOpacity="0.7" />
      <circle cx="200" cy="200" r="96" strokeOpacity="0.85" />
      <circle cx="200" cy="200" r="58" strokeOpacity="0.9" />
    </g>
    <g fill="none" stroke="#FFD97A" strokeWidth="2" strokeOpacity="0.75">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const x1 = 200 + 96 * Math.cos(a);
        const y1 = 200 + 96 * Math.sin(a);
        const x2 = 200 + 150 * Math.cos(a);
        const y2 = 200 + 150 * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </g>
    <g fill="none" stroke="#FFE9A8" strokeWidth="2.5">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * 45 * Math.PI) / 180;
        const x1 = 200 + 58 * Math.cos(a);
        const y1 = 200 + 58 * Math.sin(a);
        const x2 = 200 + 96 * Math.cos(a);
        const y2 = 200 + 96 * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </g>
    <g fill="#FFD97A" opacity="0.9">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * 45 * Math.PI) / 180;
        const cx = 200 + 122 * Math.cos(a);
        const cy = 200 + 122 * Math.sin(a);
        return <circle key={i} cx={cx} cy={cy} r="7" />;
      })}
    </g>
    <polygon
      points="200,142 258,200 200,258 142,200"
      fill="none"
      stroke="#FFE9A8"
      strokeWidth="3"
    />
    <polygon
      points="200,168 232,200 200,232 168,200"
      fill="#FFD97A"
      opacity="0.85"
    />
  </svg>
);

/** Chrome pyramid: faceted SVG with silver-to-violet gradients. */
const ChromePyramid: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.82} viewBox="0 0 600 490">
    <defs>
      <linearGradient id="chromeL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#C7D2E8" />
        <stop offset="100%" stopColor="#5A6B9A" />
      </linearGradient>
      <linearGradient id="chromeR" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EAF2FF" />
        <stop offset="50%" stopColor="#8FA3CC" />
        <stop offset="100%" stopColor="#2E3D63" />
      </linearGradient>
      <linearGradient id="chromeBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD97A" />
        <stop offset="100%" stopColor="#B07E1E" />
      </linearGradient>
    </defs>
    <polygon points="300,10 60,430 300,430" fill="url(#chromeL)" stroke="#FFFFFF" strokeWidth="2" />
    <polygon points="300,10 540,430 300,430" fill="url(#chromeR)" stroke="#DCE8FF" strokeWidth="2" />
    <polygon points="60,430 540,430 300,470 300,430" fill="url(#chromeBase)" opacity="0.9" />
    <line x1="300" y1="10" x2="300" y2="430" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
    <circle cx="300" cy="10" r="10" fill="#FFFFFF" />
  </svg>
);

/** Faceted crystal cluster. */
const Crystal: React.FC<{ size: number; hue: "pink" | "cyan" | "violet"; flip?: boolean }> = ({
  size,
  hue,
  flip,
}) => {
  const top = hue === "pink" ? "#FFC2E2" : hue === "cyan" ? "#BFF3FF" : "#D9C2FF";
  const mid = hue === "pink" ? "#FF7FBF" : hue === "cyan" ? "#4FD8F2" : "#9B6DFF";
  const dark = hue === "pink" ? "#8A2B5E" : hue === "cyan" ? "#14607A" : "#3A1B63";
  return (
    <svg
      width={size}
      height={size * 1.9}
      viewBox="0 0 200 380"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <polygon points="100,6 168,120 150,372 50,372 32,120" fill={mid} stroke="#FFFFFF" strokeWidth="2.5" />
      <polygon points="100,6 168,120 100,372 100,6" fill={top} opacity="0.85" />
      <polygon points="100,6 32,120 100,372" fill={dark} opacity="0.8" />
      <line x1="100" y1="6" x2="100" y2="372" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
      <polygon points="100,6 168,120 100,150" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
};

const ShotShell: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      width: W,
      height: H,
      overflow: "hidden",
      background: bg ?? BG,
    }}
  >
    {children}
  </div>
);

const AstralAgeVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = Math.min(7, Math.floor(frame / SHOT_FRAMES));
  const local = frame - shot * SHOT_FRAMES;
  const p = local / SHOT_FRAMES; // 0..1 within the shot

  switch (shot) {
    case 0: {
      // Shot 1 — OPENING: the Traveller, full figure, halo, title. Opacity 1 at frame 0.
      const zoom = interpolate(p, [0, 1], [1, 1.05]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_VIOLET, NEBULA_PINK, NEBULA_GOLD]}
            positions={[
              { x: 180, y: 300, r: 420 },
              { x: 900, y: 500, r: 380 },
              { x: 540, y: 1500, r: 460 },
            ]}
          />
          <Starfield seed={11} drift={-14} progress={p} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, transform: `scale(${zoom})` }}>
            <div style={{ ...titleStyle, fontSize: 92 }}>ASTRAL AGE</div>
            <div style={{ ...subStyle, fontSize: 30, marginTop: 26 }}>ONE MINUTE OF STAR MAGIC</div>
            <div style={{ width: 420, height: 3, background: "#FFD97A", margin: "34px auto 0" }} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 330,
              top: 560,
              transform: `scale(${zoom})`,
              transformOrigin: "210px 360px",
            }}
          >
            <Traveller scale={1.15} halo />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, ...subStyle, fontSize: 26, letterSpacing: 8 }}>
            A PILOT IN EIGHT VISIONS
          </div>
        </ShotShell>
      );
    }
    case 1: {
      // Shot 2 — NEBULA SEA: pastel clouds, ringed planet, drifting stars.
      const planetY = interpolate(p, [0, 1], [560, 500]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_PINK, NEBULA_VIOLET, NEBULA_ROSE, NEBULA_CYAN, NEBULA_GOLD]}
            positions={[
              { x: 200, y: 420, r: 520 },
              { x: 880, y: 900, r: 560 },
              { x: 480, y: 1400, r: 500 },
              { x: 700, y: 240, r: 380 },
              { x: 120, y: 1100, r: 340 },
            ]}
          />
          <Starfield seed={23} drift={-30} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 290,
              top: planetY,
              width: 500,
              height: 500,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 30%, #FFE9F5 0%, #FF9ECF 30%, #B26DFF 62%, #3A1B63 100%)",
              boxShadow: "0 0 90px rgba(255,158,207,0.55)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 140,
              top: planetY + 190,
              width: 800,
              height: 130,
              borderRadius: "50%",
              border: "10px solid rgba(255,217,122,0.85)",
              transform: "rotate(-14deg)",
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE NEBULA SEA
          </div>
        </ShotShell>
      );
    }
    case 2: {
      // Shot 3 — CHROME PYRAMID over a golden horizon.
      const floatY = interpolate(p, [0, 1], [0, -26]);
      const sunScale = interpolate(p, [0, 1], [1, 1.08]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_GOLD, NEBULA_VIOLET, NEBULA_PINK]}
            positions={[
              { x: 540, y: 420, r: 480 },
              { x: 150, y: 1300, r: 420 },
              { x: 950, y: 1500, r: 400 },
            ]}
          />
          <Starfield seed={37} count={110} drift={-10} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 390,
              top: 300,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "radial-gradient(circle at 50% 45%, #FFF6C9 0%, #FFD97A 45%, #FF9E5E 80%, rgba(255,158,94,0) 100%)",
              transform: `scale(${sunScale})`,
            }}
          />
          <div style={{ position: "absolute", left: 190, top: 640 + floatY }}>
            <ChromePyramid size={700} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 1300,
              height: 620,
              background:
                "radial-gradient(ellipse 720px 220px at 540px 0px, rgba(255,217,122,0.4) 0%, rgba(255,217,122,0.1) 55%, rgba(0,0,0,0) 75%), linear-gradient(180deg, rgba(58,27,99,0.55) 0%, rgba(11,6,32,0) 100%)",
              borderTop: "3px solid rgba(255,217,122,0.7)",
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE CHROME PYRAMID
          </div>
        </ShotShell>
      );
    }
    case 3: {
      // Shot 4 — SIGIL MANDALA: the Traveller small below, reaching toward the great sigil.
      const rot = interpolate(p, [0, 1], [0, 24]);
      const pulse = interpolate(p, [0, 0.5, 1], [1, 1.06, 1]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_VIOLET, NEBULA_GOLD, NEBULA_CYAN]}
            positions={[
              { x: 540, y: 700, r: 560 },
              { x: 200, y: 1600, r: 420 },
              { x: 900, y: 300, r: 360 },
            ]}
          />
          <Starfield seed={41} count={130} drift={-8} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 140,
              top: 330,
              transform: `scale(${pulse})`,
              transformOrigin: "400px 400px",
            }}
          >
            <Mandala size={800} rotation={rot} />
          </div>
          <div style={{ position: "absolute", left: 420, top: 1180 }}>
            <Traveller scale={0.62} showStaff={false} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 130, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE WAKING SIGIL
          </div>
        </ShotShell>
      );
    }
    case 4: {
      // Shot 5 — CRYSTAL GARDEN: faceted crystals rising from a violet floor.
      const rise = interpolate(p, [0, 1], [24, 0]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_CYAN, NEBULA_PINK, NEBULA_VIOLET]}
            positions={[
              { x: 300, y: 500, r: 460 },
              { x: 850, y: 900, r: 480 },
              { x: 540, y: 1700, r: 500 },
            ]}
          />
          <Starfield seed={53} count={120} drift={-12} progress={p} />
          <div style={{ position: "absolute", left: 90, top: 900 + rise }}>
            <Crystal size={210} hue="cyan" />
          </div>
          <div style={{ position: "absolute", left: 400, top: 700 + rise }}>
            <Crystal size={280} hue="pink" />
          </div>
          <div style={{ position: "absolute", left: 760, top: 960 + rise }}>
            <Crystal size={190} hue="violet" flip />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 420,
              background: "linear-gradient(180deg, rgba(18,8,43,0) 0%, #1B0F45 55%, #0B0620 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE CRYSTAL GARDEN
          </div>
        </ShotShell>
      );
    }
    case 5: {
      // Shot 6 — STARGATE: concentric portal rings, Traveller walking toward the light.
      const approach = interpolate(p, [0, 1], [0, 46]);
      const ringRot = interpolate(p, [0, 1], [0, 40]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_GOLD, NEBULA_VIOLET, NEBULA_PINK]}
            positions={[
              { x: 540, y: 800, r: 600 },
              { x: 160, y: 300, r: 380 },
              { x: 920, y: 1600, r: 420 },
            ]}
          />
          <Starfield seed={67} count={140} drift={-10} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 190,
              top: 420,
              width: 700,
              height: 700,
              borderRadius: "50%",
              border: "14px solid #FFD97A",
              boxShadow: "0 0 80px rgba(255,217,122,0.6)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 510,
              width: 520,
              height: 520,
              borderRadius: "50%",
              border: "8px solid #FFE9A8",
              transform: `rotate(${ringRot}deg)`,
            }}
          >
            <div style={{ position: "absolute", left: "50%", top: -14, width: 28, height: 28, borderRadius: "50%", background: "#FFD97A" }} />
            <div style={{ position: "absolute", left: "50%", bottom: -14, width: 28, height: 28, borderRadius: "50%", background: "#FFD97A" }} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 370,
              top: 610,
              width: 340,
              height: 340,
              borderRadius: "50%",
              background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #FFE9A8 35%, #FF9ECF 70%, rgba(178,132,255,0) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 455, top: 1230 + approach }}>
            <Traveller scale={0.5} showStaff={false} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 130, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE STARGATE
          </div>
        </ShotShell>
      );
    }
    case 6: {
      // Shot 7 — CHROME SPHERE: mirror orb with orbiting rings and starburst.
      const orbit = interpolate(p, [0, 1], [0, 55]);
      const breathe = interpolate(p, [0, 0.5, 1], [1, 1.05, 1]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_CYAN, NEBULA_VIOLET, NEBULA_GOLD]}
            positions={[
              { x: 540, y: 800, r: 560 },
              { x: 180, y: 300, r: 380 },
              { x: 900, y: 1500, r: 420 },
            ]}
          />
          <Starfield seed={71} count={150} drift={-16} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 340,
              top: 620,
              width: 400,
              height: 400,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #DCE8FF 22%, #8FA3CC 48%, #3A2A6B 78%, #12082B 100%)",
              boxShadow: "0 0 100px rgba(127,231,255,0.5)",
              transform: `scale(${breathe})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 700,
              width: 900,
              height: 240,
              borderRadius: "50%",
              border: "9px solid rgba(255,217,122,0.9)",
              transform: `rotate(${-18 + orbit * 0.2}deg)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 140,
              top: 760,
              width: 800,
              height: 140,
              borderRadius: "50%",
              border: "6px solid rgba(127,231,255,0.8)",
              transform: `rotate(${12 - orbit * 0.15}deg)`,
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, ...subStyle, fontSize: 30, letterSpacing: 7 }}>
            THE MIRROR STAR
          </div>
        </ShotShell>
      );
    }
    default: {
      // Shot 8 — FINALE: the Traveller returns, same framing as the opening, mandala halo.
      const zoom = interpolate(p, [0, 1], [1.05, 1]);
      const rot = interpolate(p, [0, 1], [0, 18]);
      return (
        <ShotShell>
          <Nebula
            colors={[NEBULA_GOLD, NEBULA_VIOLET, NEBULA_PINK]}
            positions={[
              { x: 180, y: 300, r: 420 },
              { x: 900, y: 500, r: 380 },
              { x: 540, y: 1500, r: 460 },
            ]}
          />
          <Starfield seed={11} drift={-14} progress={p} />
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 480,
              opacity: 0.9,
              transform: `scale(${zoom})`,
              transformOrigin: "450px 450px",
            }}
          >
            <Mandala size={900} rotation={rot} opacity={0.85} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 330,
              top: 560,
              transform: `scale(${zoom})`,
              transformOrigin: "210px 360px",
            }}
          >
            <Traveller scale={1.15} halo />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 150 }}>
            <div style={{ ...titleStyle, fontSize: 92 }}>ASTRAL AGE</div>
            <div style={{ ...subStyle, fontSize: 30, marginTop: 26 }}>THE JOURNEY BEGINS</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, ...subStyle, fontSize: 26, letterSpacing: 8 }}>
            THE TRAVELLER REMEMBERS THE WAY HOME
          </div>
        </ShotShell>
      );
    }
  }
};

export const MyComposition: React.FC = () => {
  return (
    <Composition
      id="AstralAge"
      component={AstralAgeVideo}
      durationInFrames={DURATION}
      fps={FPS}
      width={W}
      height={H}
    />
  );
};
