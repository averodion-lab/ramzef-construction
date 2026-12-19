import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import VideoCard from "@/components/VideoCard";
import { breadcrumbLd, pageMeta, videoLd } from "@/lib/seo";
import { SERVICES, serviceUrl, VIDEOS, videoSlug, videoUrl } from "@/lib/site";

/* One watch page per project video. A page whose main content is the video is
   what Google and Bing show in video results; the VideoObject markup and the
   video sitemap entry (app/sitemap.ts) point them here. */

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ slug: videoSlug(v) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = VIDEOS.find((x) => videoSlug(x) === slug);
  if (!v) return {};
  return pageMeta({
    title: v.name,
    description: `Watch a ${v.title.toLowerCase()} project by a family-owned Georgia remodeling company. ${v.text}`,
    path: videoUrl(v),
    image: v.poster,
    keywords: [v.name.toLowerCase(), `${v.title.toLowerCase()} video`, "remodeling project video Georgia"],
  });
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const v = VIDEOS.find((x) => videoSlug(x) === slug);
  if (!v) notFound();

  const service = SERVICES.find((s) => s.videos.includes(v.src));
  const more = [
    ...VIDEOS.filter((x) => x !== v && service?.videos.includes(x.src)),
    ...VIDEOS.filter((x) => x !== v && !service?.videos.includes(x.src)),
  ].slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Project videos", path: "/project-videos/" },
            { name: v.name, path: videoUrl(v) },
          ]),
          videoLd(v),
        ]}
      />
      <Header overlay />

      <section className="bg-ink pt-36 text-cream sm:pt-44">
        {/* Phones: title, video, text. Desktop: video on the left, title and text on the right. */}
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-14 sm:px-8 sm:pb-20 lg:grid-cols-[minmax(0,26rem)_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-0">
          <div className="lg:col-start-2 lg:row-start-2">
            <nav aria-label="Breadcrumb" className="text-sm text-cream/60">
              <Link href="/" className="hover:text-cream">
                Home
              </Link>
              <span aria-hidden="true"> › </span>
              <Link href="/project-videos/" className="hover:text-cream">
                Project videos
              </Link>
            </nav>
            <p className="lux-label mt-6 text-stone sm:mt-8">{service ? service.title : "Project video"}</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">{v.name}</h1>
          </div>
          <div className="mx-auto w-full max-w-[26rem] overflow-hidden rounded-2xl bg-coal lg:col-start-1 lg:row-span-4 lg:row-start-1">
            <video
              src={BASE + v.src}
              poster={BASE + v.poster}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={v.name}
              className={`block w-full ${v.portrait ? "aspect-[9/16]" : "aspect-video"} object-cover`}
            />
          </div>
          <div className="lg:col-start-2 lg:row-start-3">
            <p className="max-w-lg text-lg leading-relaxed text-cream/80 lg:mt-6">{v.text}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-cream/65">
              A real project by our family crew, filmed after we finished. Every photo and video on this site is our own work.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 sm:mt-10">
              <Link href="/contact/" className="btn btn-red">
                Get a free estimate
              </Link>
              {service && (
                <Link href={serviceUrl(service)} className="tap lux-label border-b border-current pb-1">
                  More {service.title.toLowerCase()}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="font-display text-4xl sm:text-5xl">
          More <em>project videos</em>
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {more.map((x) => (
            <li key={x.src}>
              <VideoCard v={x} />
            </li>
          ))}
        </ul>
        <Link href="/project-videos/" className="tap lux-label mt-10 inline-block border-b border-ink pb-1">
          All project videos
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
