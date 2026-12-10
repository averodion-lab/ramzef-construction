import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/* ramzefconstruction.com/review/ → Google's "write a review" form.
   The QR code on the printed review card points here (see marketing/review-card/),
   so the card keeps working even if Google's review link changes: update
   SITE.reviewUrl instead. Static export can't send a server redirect, so the
   page forwards in the browser. */
export const metadata: Metadata = {
  title: "Leave us a review",
  robots: { index: false, follow: false },
};

export default function Review() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(SITE.reviewUrl)})` }} />
      <p className="lux-label text-muted">Thank you</p>
      <h1 className="mt-5 font-display text-5xl">Leave us a review on Google</h1>
      <p className="mt-5 text-muted">Taking you to Google…</p>
      <a href={SITE.reviewUrl} className="btn btn-red mt-10">
        Write a review
      </a>
    </section>
  );
}
