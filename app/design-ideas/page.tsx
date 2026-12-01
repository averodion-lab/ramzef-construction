import type { Metadata } from "next";
import Header from "@/components/Header";
import { TemplateClose, TemplateHero, TemplateProof, TemplateServices } from "@/components/ideas/Template";

/* A private preview page: design ideas from kovsk.com shown on Ramzef content,
   for the owner to choose from. Not linked from the site and not indexed. */
export const metadata: Metadata = {
  title: "Design ideas",
  robots: { index: false, follow: false },
};

export default function DesignIdeas() {
  return (
    <>
      <Header />
      <section className="border-b border-line bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <p className="lux-label text-brick-dark">Preview only, not on the live site</p>
          <h1 className="mt-3 text-2xl font-semibold">Redesign template: a slice of the home page</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
            Built from the review with the new design skills: a clear hero with your real photos, quiet colors with red only on actions, one shape
            for photos and buttons, a tape-measure line as the signature, and photos leading every section. Hover the rows and buttons.
          </p>
        </div>
      </section>
      <TemplateHero />
      <TemplateServices />
      <TemplateProof />
      <TemplateClose />
    </>
  );
}
