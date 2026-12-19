import Link from "next/link";
import { videoUrl, type Video } from "@/lib/site";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Poster card linking to a watch page (also used on /project-videos/). */
export default function VideoCard({ v }: { v: Video }) {
  return (
    <Link href={videoUrl(v)} className="group block">
      <span className="relative block aspect-[9/14] overflow-hidden rounded-2xl bg-coal">
        {/* eslint-disable-next-line @next/next/no-img-element -- posters are plain files next to the videos */}
        <img
          src={BASE + v.poster}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 4v16l13-8z" />
          </svg>
        </span>
      </span>
      <span className="mt-3 block font-semibold group-hover:text-brick">{v.name}</span>
      <span className="mt-1 block text-sm text-muted">{Math.round(v.seconds)} sec</span>
    </Link>
  );
}
