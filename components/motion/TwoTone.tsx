"use client";

import useScrollProgress from "./useScrollProgress";

/** A two-line heading (after kovsk.com): the first line solid, the second
 *  starts grey and fills with colour, left to right, as it scrolls up the
 *  screen. With reduced motion the second line is simply coloured. */
export default function TwoTone({
  first,
  second,
  as: Tag = "h2",
  dark = false,
  className = "",
}: {
  first: string;
  second: string;
  as?: "h1" | "h2";
  dark?: boolean;
  className?: string;
}) {
  const [ref, p] = useScrollProgress<HTMLHeadingElement>();
  // Fill from 0% when the heading is low on the screen to 100% near the middle.
  const fill = Math.round(Math.min(1, Math.max(0, (p - 0.18) / 0.32)) * 100);
  const lit = dark ? "#d8c2a4" : "#1a1a1a";
  const dim = dark ? "rgba(247,244,239,0.28)" : "rgba(26,26,26,0.22)";
  return (
    <Tag ref={ref} className={`font-display leading-[1.02] ${className}`}>
      <span className="block">{first}</span>
      <span
        className="block bg-clip-text pb-[0.08em] text-transparent motion-reduce:!bg-none motion-reduce:!text-current"
        style={{
          backgroundImage: `linear-gradient(90deg, ${lit} ${fill}%, ${dim} ${fill}%)`,
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        {second}
      </span>
    </Tag>
  );
}
