import Image from "next/image";

/** Photo banner at the top of the inner pages, under the clear header. */
export default function PageHero({
  image,
  title,
  accent,
  text,
  compact = false,
}: {
  image: string;
  title: string;
  accent?: string;
  text?: string;
  /** Shorter banner, for pages where what comes next matters most (contact form). */
  compact?: boolean;
}) {
  return (
    <section
      className={`relative flex flex-col items-center justify-end overflow-hidden px-5 text-center text-cream ${
        compact ? "pb-10 pt-36 sm:pt-40" : "min-h-[32rem] pb-20 pt-40 sm:min-h-[36rem]"
      }`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image src={image} alt="" fill priority sizes="100vw" className="hero-zoom object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/75" />
      <div className="relative">
        <h1 className={`font-display font-normal leading-[1.02] ${compact ? "text-5xl sm:text-7xl" : "text-6xl sm:text-8xl"}`}>
          <span className="lux-line">
            <span style={{ animationDelay: "0.3s" }}>{title}</span>
          </span>
          {accent && (
            <span className="lux-line">
              <span style={{ animationDelay: "0.5s" }}>{accent}</span>
            </span>
          )}
        </h1>
        {text && (
          <p className="lux-fade mx-auto mt-6 max-w-xl leading-relaxed text-cream/85" style={{ animationDelay: "0.7s" }}>
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
