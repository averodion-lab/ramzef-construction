import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Web app manifest: name, colours and icons when the site is saved to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} LLC`,
    short_name: SITE.short,
    description: "Family-owned home remodeling in Atlanta and across Georgia.",
    start_url: "./",
    display: "browser",
    background_color: "#f7f4ef",
    theme_color: "#1a1a1a",
    icons: [
      { src: "icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
