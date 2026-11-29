"use client";

import useScrollProgress from "./useScrollProgress";

/** A paragraph whose words light up one by one as it scrolls through the
 *  screen. The last `accentWords` words are set in red italics. */
export default function LitStatement({ text, accentWords = 3 }: { text: string; accentWords?: number }) {
  const [ref, p] = useScrollProgress<HTMLParagraphElement>();
  const words = text.split(" ");
  const lit = Math.round(Math.min(1, Math.max(0, (p - 0.2) / 0.4)) * words.length);
  return (
    <p ref={ref} className="font-display text-[2rem] leading-[1.3] sm:text-[3.2rem]">
      {words.map((w, i) => (
        <span key={i} className="transition-opacity duration-500 motion-reduce:!opacity-100" style={{ opacity: i < lit ? 1 : 0.16 }}>
          {i >= words.length - accentWords ? <em className="text-brick">{w}</em> : w}{" "}
        </span>
      ))}
    </p>
  );
}
