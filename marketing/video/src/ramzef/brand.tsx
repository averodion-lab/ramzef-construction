import { loadFont as loadSerif } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadSans } from "@remotion/google-fonts/Montserrat";
import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

/* Ramzef brand for video ads. Colours, type and rules:
   .claude/skills/ramzef-marketing/brand.md and ads.md (repo root).
   9:16 safe zone for Reels/TikTok/Shorts: keep text between y=260 and
   y=1480 and at least 80px from the left, 140px from the right. */

export const { fontFamily: SERIF } = loadSerif("normal", { weights: ["400", "500"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400", "500"], subsets: ["latin"] });
export const { fontFamily: SANS } = loadSans("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const C = {
  ink: "#141312",
  cream: "#f7f4ef",
  stone: "#d8c2a4",
  red: "#c62828",
  redLight: "#e53935",
};
export const PHONE = "(678) 525-1010";
export const SAFE = { top: 260, bottom: 1480, left: 80, right: 140 };

export const media = (f: string) => staticFile(`media/${f}`);

/** Rises and fades in, starting `delay` frames into the scene. */
export const useRise = (delay = 0, distance = 40) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 22 });
  return { opacity: p, transform: `translateY(${(1 - p) * distance}px)` };
};

/** Full-frame photo with a slow push-in (Ken Burns). */
export const Photo: React.FC<{ src: string; from?: number; to?: number; pos?: string; dim?: number }> = ({
  src,
  from = 1.04,
  to = 1.12,
  pos = "center",
  dim = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(frame, [0, durationInFrames], [from, to], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.ink }}>
      <Img src={media(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s) }} />
      {dim > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(15,14,13,${dim})` }} />}
    </AbsoluteFill>
  );
};

/** Soft dark gradients so text reads on any photo. */
export const Shade: React.FC<{ top?: number; bottom?: number }> = ({ top = 0.75, bottom = 0.85 }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(15,14,13,${top}) 0%, rgba(15,14,13,0) 32%, rgba(15,14,13,0) 52%, rgba(15,14,13,${bottom}) 100%)`,
    }}
  />
);

export const Label: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: "0.32em", textTransform: "uppercase", color: C.stone, ...style }}>
    {children}
  </div>
);

/** Serif headline with an optional italic stone accent line. */
export const Headline: React.FC<{ plain: string; accent?: string; size?: number; delay?: number; style?: React.CSSProperties }> = ({
  plain,
  accent,
  size = 112,
  delay = 0,
  style,
}) => {
  const a = useRise(delay);
  const b = useRise(delay + 8);
  return (
    <div style={{ fontFamily: SERIF, fontWeight: 400, fontSize: size, lineHeight: 0.98, fontVariantNumeric: "lining-nums", color: C.cream, textShadow: "0 2px 24px rgba(0,0,0,.35)", ...style }}>
      <div style={a}>{plain}</div>
      {accent && <div style={{ ...b, fontStyle: "italic", color: C.stone }}>{accent}</div>}
    </div>
  );
};

/** Pill tag like "BEFORE" / "AFTER". */
export const Tag: React.FC<{ children: React.ReactNode; light?: boolean; delay?: number; style?: React.CSSProperties }> = ({
  children,
  light,
  delay = 0,
  style,
}) => {
  const r = useRise(delay, 20);
  return (
    <div
      style={{
        position: "absolute",
        padding: "16px 30px",
        borderRadius: 999,
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 24,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        background: light ? C.cream : "rgba(15,14,13,.78)",
        color: light ? "#1a1a1a" : C.cream,
        border: `1px solid ${light ? C.cream : "rgba(247,244,239,.3)"}`,
        ...r,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Before photo, then a cream line sweeps across and reveals the after photo. */
export const Wipe: React.FC<{ before: string; after: string; bLabel?: string; aLabel?: string; at?: number; dur?: number; pos?: string }> = ({
  before,
  after,
  bLabel = "Before",
  aLabel = "After",
  at = 20,
  dur = 24,
  pos = "center",
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const x = p * 100;
  return (
    <AbsoluteFill>
      <Photo src={before} pos={pos} from={1.06} to={1.1} />
      <AbsoluteFill style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        <Photo src={after} pos={pos} from={1.06} to={1.1} />
      </AbsoluteFill>
      {p > 0 && p < 1 && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${x}%`, width: 6, marginLeft: -3, background: C.cream, boxShadow: "0 0 30px rgba(0,0,0,.5)" }} />
      )}
      <Shade top={0.55} bottom={0.55} />
      <div style={{ opacity: 1 - p }}>
        <Tag style={{ left: SAFE.left, top: 1330 }}>{bLabel}</Tag>
      </div>
      {p >= 1 && (
        <Tag light delay={at + dur} style={{ left: SAFE.left, top: 1330 }}>
          {aLabel}
        </Tag>
      )}
    </AbsoluteFill>
  );
};

export const Stars: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <span style={{ color: "#f5b301", letterSpacing: "0.12em", fontSize: size }}>★★★★★</span>
);

/** A real Google review over a dimmed photo. Quote must be verbatim. */
export const Review: React.FC<{ photo: string; quote: string; who: string; pos?: string }> = ({ photo, quote, who, pos }) => {
  const a = useRise(4);
  const b = useRise(12);
  const c = useRise(22);
  return (
    <AbsoluteFill>
      <Photo src={photo} pos={pos} dim={0.62} from={1.1} to={1.16} />
      <AbsoluteFill style={{ padding: `0 ${SAFE.right}px 0 ${SAFE.left}px`, justifyContent: "center" }}>
        <div style={a}>
          <Stars />
          <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: "0.28em", color: C.stone, marginLeft: 18, verticalAlign: "middle" }}>
            GOOGLE REVIEW
          </span>
        </div>
        <div style={{ ...b, fontFamily: SERIF, fontStyle: "italic", fontSize: 76, lineHeight: 1.1, color: C.cream, marginTop: 34 }}>&ldquo;{quote}&rdquo;</div>
        <div style={{ ...c, fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: "0.24em", textTransform: "uppercase", color: C.stone, marginTop: 34 }}>
          — {who}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MARK_PATHS = (
  <>
    <path fillRule="evenodd" fill="#d32f2f" d="M60 3 117 50h-12v57H15V50H3L60 3Zm0 19L27 49v49h66V49L60 22Z" />
    <path fill="#1c1c1c" d="M60 22 93 49v49H27V49L60 22Z" />
    {[
      [31, 47],
      [61, 47],
      [31, 73],
      [61, 73],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="28" height="22" rx="3" fill="#2a2a2a" />
    ))}
    <g transform="translate(31 47)" fill="none" stroke="#d32f2f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 9h16M6 9v7M9.5 9v7M13 9v7M16.5 9v7M20 6v10" />
      <path d="M5 16h18M8 19l3-3M13 19l3-3M18 19l3-3" />
    </g>
    <g transform="translate(61 47)" fill="none" stroke="#d32f2f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h19v2a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-2Z" fill="#d32f2f" />
      <path d="M8 12V6a2.5 2.5 0 0 1 5 0M9 18l-1 2M20 18l1 2" />
    </g>
    <g transform="translate(31 73)" stroke="#d32f2f" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M12 3h4v3l4 3H8l4-3V3Z" fill="#d32f2f" />
      <rect x="5" y="12" width="18" height="7" fill="#d32f2f" />
      <path d="M11 12v7M17 12v7" stroke="#2a2a2a" strokeWidth="1.4" />
    </g>
    <g transform="translate(61 73)">
      <path d="M8 19 18 8" stroke="#d32f2f" strokeWidth="3" strokeLinecap="round" />
      <path d="M14.5 4.5 19 2l4 4-2.5 4.5-6-6Z" fill="#d32f2f" />
    </g>
  </>
);

export const Logo: React.FC<{ scale?: number; style?: React.CSSProperties }> = ({ scale = 1, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 * scale, ...style }}>
    <svg viewBox="0 0 120 110" style={{ width: 84 * scale, height: "auto" }}>
      {MARK_PATHS}
    </svg>
    <div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34 * scale, letterSpacing: "0.26em", color: C.stone, lineHeight: 1 }}>RAMZEF</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14 * scale, letterSpacing: "0.46em", color: C.redLight, marginTop: 9 * scale }}>CONSTRUCTION</div>
    </div>
  </div>
);

/** Closing card: logo, offer, phone, site. */
export const EndCard: React.FC<{ line?: string }> = ({ line = "Family-owned · Canton, Georgia" }) => {
  const a = useRise(2);
  const b = useRise(10);
  const c = useRise(18);
  const d = useRise(26);
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, padding: `0 ${SAFE.right}px 0 ${SAFE.left}px`, justifyContent: "center" }}>
      <div style={a}>
        <Logo scale={1.25} />
      </div>
      <div style={{ ...b, fontFamily: SERIF, fontSize: 108, lineHeight: 0.98, color: C.cream, marginTop: 70 }}>
        Let&rsquo;s talk about
        <br />
        <span style={{ fontStyle: "italic", color: C.stone }}>your home.</span>
      </div>
      <div style={{ ...c, marginTop: 64 }}>
        <div
          style={{
            display: "inline-block",
            background: C.red,
            color: "#fff",
            borderRadius: 999,
            padding: "30px 52px",
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          Free in-home estimate
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 60, letterSpacing: "0.04em", fontVariantNumeric: "lining-nums tabular-nums", color: C.cream, marginTop: 40 }}>{PHONE}</div>
      </div>
      <div style={{ ...d, marginTop: 30 }}>
        <Label style={{ fontSize: 24, color: "rgba(247,244,239,.75)" }}>ramzefconstruction.com</Label>
        <Label style={{ fontSize: 22, marginTop: 18 }}>{line}</Label>
      </div>
    </AbsoluteFill>
  );
};

/** Light film grain over everything for a premium, less "digital" look. */
export const Grain: React.FC = () => (
  <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <svg width="100%" height="100%">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
);
