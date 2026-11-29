import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { IdeaCases, IdeaFinalCta, IdeaFloatingCall, IdeaPlanner, IdeaStrip, IdeaTimeline } from "@/components/ideas/Ideas";

/* A private preview page: design ideas from kovsk.com shown on Ramzef content,
   for the owner to choose from. Not linked from the site and not indexed. */
export const metadata: Metadata = {
  title: "Design ideas",
  robots: { index: false, follow: false },
};

function Idea({ letter, title, from, where, children }: { letter: string; title: string; from: string; where: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-start gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brick font-sans text-2xl font-bold text-white">{letter}</span>
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
              <p className="mt-1 text-muted">From kovsk.com: {from}</p>
            </div>
          </div>
          <p className="max-w-sm rounded-2xl bg-sand px-4 py-3 text-sm text-muted">
            <span className="font-semibold text-ink">Where it would go: </span>
            {where}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function DesignIdeas() {
  return (
    <>
      <Header />
      <section className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-20">
        <p className="lux-label text-brick">Preview only, not on the live site</p>
        <h1 className="mt-5 font-display text-5xl sm:text-7xl">
          More ideas from <em>kovsk.com</em>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted">
          Six ideas, each shown as a working example with your photos and text. Try them (click, drag, toggle), then tell me which letters to add to the
          website.
        </p>
      </section>

      <Idea letter="A" title="Project timeline card" from="the “growth plan” dashboard under their headline" where="Home page, replacing the “Three simple steps” section.">
        <IdeaTimeline />
      </Idea>

      <Idea letter="B" title="Project planner" from="the “How many people would you need to hire?” slider" where="Home page before the FAQ, and on the Contact page. “Send this to us” opens the contact form.">
        <IdeaPlanner />
      </Idea>

      <Idea letter="C" title="Project cards" from="the Projects page (laptop mock-ups on dark cards)" where="Portfolio page, above the photo grid, as featured projects.">
        <IdeaCases />
      </Idea>

      <Idea letter="D" title="Moving word strip" from="the moving “brands we’ve worked with” logo strip" where="Home page, right under the showreel.">
        <IdeaStrip />
      </Idea>

      <Idea letter="E" title="Closing call to action" from="the “Start with one conversation” section at the end" where="Bottom of every page, replacing the current photo call-to-action band.">
        <IdeaFinalCta />
      </Idea>

      <Idea letter="F" title="Floating call button on phones" from="the “Talk with our team” button that stays on screen" where="Bottom of the screen on phones only, on every page.">
        <IdeaFloatingCall />
      </Idea>
    </>
  );
}
