import { Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { C, EndCard, Grain, Headline, Label, media, Photo, Review, SAFE, SANS, Shade, useRise, Wipe } from "./brand";

/* Three 9:16 video ads (Reels / Stories / TikTok / Shorts), 30 fps, silent:
   add licensed music in the ad platform. All footage and photos are Ramzef's
   own projects; review quotes are verbatim Google reviews. */

const T = 10; // crossfade frames between scenes
const cross = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />;

/** Caption chip near the bottom of the safe zone. */
const Chip: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 6 }) => {
  const r = useRise(delay, 24);
  return (
    <div style={{ position: "absolute", left: SAFE.left, right: SAFE.right, top: 1300 }}>
      <span
        style={{
          ...r,
          display: "inline-block",
          padding: "20px 34px",
          borderRadius: 18,
          background: "rgba(15,14,13,.8)",
          color: C.cream,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 40,
          lineHeight: 1.2,
        }}
      >
        {children}
      </span>
    </div>
  );
};

const Top: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: SAFE.left, right: SAFE.right, top: SAFE.top + 20 }}>{children}</div>
);

const Clip: React.FC<{ src: string; trimSec: number }> = ({ src, trimSec }) => {
  const { fps } = useVideoConfig();
  return <Video src={media(src)} trimBefore={Math.round(trimSec * fps)} muted objectFit="cover" style={{ width: "100%", height: "100%" }} />;
};

/* ---------- 1. From bare studs to this ---------- */

export const STUDS_FRAMES = 54 + 96 + 84 + 84 + 78 - 4 * T;
export const StudsToFinished: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook: finished room" durationInFrames={54}>
        <Photo src="spa-bath-room-after.jpg" from={1.14} to={1.04} />
        <Shade top={0.8} bottom={0.3} />
        <Top>
          <Label>Full bathroom remodel</Label>
          <Headline plain="From bare studs" accent="to this." size={116} delay={4} style={{ marginTop: 26 }} />
        </Top>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Reveal 1" durationInFrames={96}>
        <Wipe before="spa-bath-room-before.jpg" after="spa-bath-room-after.jpg" bLabel="Stripped to the studs" aLabel="Finished" at={22} dur={28} />
        <Top>
          <Label>Same room</Label>
        </Top>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Reveal 2" durationInFrames={84}>
        <Wipe before="spa-bath-tub-before.jpg" after="spa-bath-tub-after.jpg" bLabel="Stripped to the studs" aLabel="Finished" at={16} dur={26} />
        <Top>
          <Label>Same shower</Label>
        </Top>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Review" durationInFrames={84}>
        <Review
          photo="spa-bath-tub-after.jpg"
          quote="They get the job done right, finish on time, and always clean up after themselves."
          who="Marco L."
        />
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="End card" durationInFrames={78}>
        <EndCard />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Grain />
  </AbsoluteFill>
);

/* ---------- 2. Kitchen walkthrough ---------- */

export const KITCHEN_FRAMES = 105 + 105 + 135 + 96 + 78 - 4 * T;
export const KitchenWalkthrough: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook: wide shot" durationInFrames={105}>
        <Clip src="kitchen-white-navy-walkthrough.mp4" trimSec={0} />
        <Shade top={0.8} bottom={0.5} />
        <Top>
          <Label>Kitchen remodel · Real project</Label>
          <Headline plain="Walk into" accent="this kitchen." size={116} delay={2} style={{ marginTop: 26 }} />
        </Top>
        <Chip delay={30}>Double wall ovens</Chip>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Details" durationInFrames={105}>
        <Clip src="kitchen-white-navy-walkthrough.mp4" trimSec={4.5} />
        <Shade top={0.35} bottom={0.5} />
        <Chip>Under-cabinet lighting</Chip>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Island" durationInFrames={135}>
        <Clip src="kitchen-white-navy-walkthrough.mp4" trimSec={16.5} />
        <Shade top={0.35} bottom={0.5} />
        <Chip>A two-tone kitchen with a big island</Chip>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Review" durationInFrames={96}>
        <Review
          photo="white-kitchen-navy-island.jpg"
          quote="Our kitchen is absolutely beautiful. They were very respectful of our home and took great care to contain the construction."
          who="Melissa K. · Kitchen remodel"
        />
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="End card" durationInFrames={78}>
        <EndCard />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Grain />
  </AbsoluteFill>
);

/* ---------- 3. We don't do inserts ---------- */

const HookText: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink, padding: `0 ${SAFE.right}px 0 ${SAFE.left}px`, justifyContent: "center" }}>
    <Headline plain="We don’t do" accent="one-day inserts." size={124} delay={2} />
  </AbsoluteFill>
);

export const INSERTS_FRAMES = 54 + 105 + 96 + 84 + 78 - 4 * T;
export const NoInserts: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={54}>
        <HookText />
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="We do this" durationInFrames={105}>
        <Photo src="gold-fixture-shower.jpg" from={1.16} to={1.04} />
        <Shade top={0.8} bottom={0.5} />
        <Top>
          <Headline plain="We do" accent="this." size={130} delay={4} />
        </Top>
        <Chip delay={34}>Walk-in shower · gold fixtures</Chip>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Before / after" durationInFrames={96}>
        <Wipe before="bath-marble-before.jpg" after="bath-marble-after.jpg" at={22} dur={28} />
        <Top>
          <Label>Same bathroom</Label>
        </Top>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="Studs to finished" durationInFrames={84}>
        <Wipe before="spa-bath-tub-before.jpg" after="spa-bath-tub-after.jpg" bLabel="Stripped to the studs" aLabel="Finished" at={16} dur={26} />
        <Top>
          <Label>Down to the studs</Label>
        </Top>
      </TransitionSeries.Sequence>
      {cross()}
      <TransitionSeries.Sequence name="End card" durationInFrames={78}>
        <EndCard line="Full remodels · Family-owned · Canton, GA" />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Grain />
  </AbsoluteFill>
);
