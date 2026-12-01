import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-32 text-center">
        <p className="lux-label text-muted">Page not found</p>
        <h1 className="mt-5 font-display text-6xl">
          This room is <em>still under construction.</em>
        </h1>
        <Link href="/" className="btn btn-dark mt-10">
          Back to home
        </Link>
      </section>
    </>
  );
}
