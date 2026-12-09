import Image from "next/image";
import Link from "next/link";
import { formatDate, postUrl, type BlogPost } from "@/lib/blog";

/** A blog post as a card: photo, topic, title, short summary. */
export default function PostCard({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  return (
    <Link href={postUrl(post)} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority={priority}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <p className="lux-label mt-6 text-muted">{post.topic}</p>
      <h3 className="mt-3 font-display text-3xl leading-tight transition-colors group-hover:text-brick">{post.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
      <p className="mt-4 text-sm text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
      </p>
    </Link>
  );
}
