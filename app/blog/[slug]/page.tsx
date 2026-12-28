import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import InView from "@/components/motion/InView";
import { formatDate, POSTS, postUrl } from "@/lib/blog";
import { abs, breadcrumbLd, BUSINESS_ID, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.seoTitle, description: p.description, path: postUrl(p),
    image: `/og/blog-${p.slug}.jpg`,
    keywords: p.keywords,
    article: { published: p.date, section: p.topic },
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((x) => x.slug === slug);
  if (!post) notFound();

  const url = postUrl(post);
  // Newest first, at most three.
  const others = POSTS.filter((x) => x.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  // Put a short call to action halfway through the article.
  const middle = Math.ceil(post.sections.length / 2);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": abs(`${url}#article`),
    headline: post.title,
    description: post.description,
    image: [abs(post.image.src)],
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: abs(url),
    author: { "@type": "Organization", name: SITE.name, url: abs("/") },
    publisher: { "@id": BUSINESS_ID },
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Blog", path: "/blog/" },
            { name: post.title, path: url },
          ]),
          articleLd,
        ]}
      />
      <Header overlay />
      <PageHero image={post.image.src} title={post.heading[0]} accent={post.heading[1]} />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 text-sm text-muted sm:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-brick">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href="/blog/" className="hover:text-brick">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-ink">
            {post.topic}
          </li>
        </ol>
      </nav>

      <article className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <header>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">{post.title}</h2>
          <p className="mt-5 text-sm text-muted">
            By {SITE.name} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
          </p>
        </header>

        <div className="mt-10 space-y-12 text-lg leading-relaxed text-bark">
          {post.sections.map((s, i) => (
            <div key={i}>
              {i === middle && (
                <aside className="mb-12 flex flex-col gap-5 rounded-2xl bg-ink p-7 text-cream sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-display text-2xl leading-snug">Thinking about a project like this?</p>
                  <Link href="/contact/" className="btn btn-red shrink-0">
                    Get a free estimate
                  </Link>
                </aside>
              )}
              <section>
                {s.heading && <h2 className="mb-5 font-display text-3xl leading-tight text-ink sm:text-4xl">{s.heading}</h2>}
                <div className="space-y-5">
                  {s.paragraphs.map((t) => (
                    <p key={t.slice(0, 40)}>{t}</p>
                  ))}
                </div>
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.more && (
                  <Link href={s.more.href} className="mt-5 inline-block border-b border-current pb-0.5 text-base font-semibold text-ink transition-colors hover:text-brick">
                    {s.more.label} →
                  </Link>
                )}
                {s.image && (
                  <InView className="lux-clip relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:768px) 48rem, 100vw" className="object-cover" />
                  </InView>
                )}
              </section>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-line pt-8">
          <Link href={post.service.href} className="btn btn-red max-w-full whitespace-normal text-center">
            {post.service.href === "/contact/" ? "Get a free estimate" : `See our ${post.service.label.toLowerCase()} work`}
          </Link>
          <Link href="/blog/" className="tap lux-label border-b border-current pb-1">
            All articles
          </Link>
        </div>
      </article>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-4xl sm:text-5xl">
            More from the blog.
          </h2>
          <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
