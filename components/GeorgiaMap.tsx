"use client";

import { useEffect, useRef } from "react";
import georgia from "@/lib/georgia.json";

/** A real map of the service area: OpenStreetMap tiles (darkened to suit the
 *  section), Georgia's state line lit in red with everything outside it dimmed,
 *  the Atlanta metro circled with a pulsing pin, and North / South Georgia
 *  labelled. Leaflet loads only in the browser. Scroll-wheel zoom is off so
 *  the page scrolls normally; on phones the map doesn't grab the finger. */

const ATLANTA: [number, number] = [33.749, -84.388];
const LABELS: { text: string; at: [number, number]; main?: boolean }[] = [
  { text: "North Georgia", at: [34.72, -83.95] },
  { text: "Atlanta Metro", at: [33.42, -84.39], main: true },
  { text: "South Georgia", at: [31.55, -83.25] },
];

export default function GeorgiaMap({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !box.current) return;
      const touch = window.matchMedia("(hover: none)").matches;
      map = L.map(box.current, {
        scrollWheelZoom: false,
        dragging: !touch,
        touchZoom: true,
        zoomSnap: 0.25,
        attributionControl: true,
      });
      // No "Leaflet" link or flag; only the OpenStreetMap credit, which its
      // licence requires to stay visible on the map.
      map.attributionControl.setPrefix(false);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 12,
        minZoom: 5,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        className: "ga-tiles",
      }).addTo(map);

      // Dim everything outside Georgia: a world-sized shape with Georgia cut out.
      const ring = (georgia.geometry.coordinates as number[][][])[0].map(([lng, lat]) => [lat, lng] as [number, number]);
      L.polygon(
        [
          [
            [85, -180],
            [85, 180],
            [-85, 180],
            [-85, -180],
          ],
          ring,
        ],
        { stroke: false, fillColor: "#0f0e0d", fillOpacity: 0.62, interactive: false },
      ).addTo(map);
      const state = L.polygon(ring, { color: "#e53935", weight: 2, fillColor: "#e53935", fillOpacity: 0.06, interactive: false }).addTo(map);

      // Atlanta metro: dashed circle and a pulsing pin.
      L.circle(ATLANTA, { radius: 60000, color: "#e53935", weight: 1.5, dashArray: "5 6", fillColor: "#e53935", fillOpacity: 0.12, interactive: false }).addTo(map);
      L.marker(ATLANTA, {
        icon: L.divIcon({ className: "", html: '<span class="ga-pin"><span></span></span>', iconSize: [22, 22], iconAnchor: [11, 11] }),
        keyboard: false,
      })
        .addTo(map)
        .bindTooltip("<strong>Ramzef Construction</strong><br>Atlanta metro · North &amp; South GA", {
          direction: "right",
          offset: [14, 0],
          permanent: true,
          className: "ga-tip",
        });

      for (const l of LABELS.filter((x) => !x.main)) {
        L.marker(l.at, {
          icon: L.divIcon({ className: "", html: `<span class="ga-label">${l.text}</span>`, iconSize: [160, 20], iconAnchor: [80, 10] }),
          interactive: false,
          keyboard: false,
        }).addTo(map);
      }

      map.fitBounds(state.getBounds(), { padding: [18, 18] });
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={box}
      className={`ga-map ${className}`}
      role="img"
      aria-label="Map of Georgia showing our service area: the Atlanta metro, North Georgia and South Georgia"
    />
  );
}
