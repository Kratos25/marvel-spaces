"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ShowcaseProperty } from "@/types";
import { cn } from "@/lib/utils";

const MAX_TILES = 5;

/** Tile widths (out of 12 columns) for each number of tiles, following the wireframe mosaic. */
const LAYOUTS: Record<number, string[]> = {
  1: ["md:col-span-12"],
  2: ["md:col-span-7", "md:col-span-5"],
  3: ["md:col-span-5", "md:col-span-4", "md:col-span-3"],
  4: ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"],
  5: ["md:col-span-8", "md:col-span-4", "md:col-span-5", "md:col-span-4", "md:col-span-3"],
};

type Tile = { key: string; src: string; title: string; slug: string };

function shuffle<T>(items: T[]) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * One photo per property (its cover, or first gallery photo if it has no cover).
 * If there are fewer than five properties, other gallery photos fill the gaps.
 */
function pickTiles(properties: ShowcaseProperty[], random: boolean): Tile[] {
  const order = random ? shuffle(properties) : properties;
  const used = new Set<string>();
  const tiles: Tile[] = [];

  for (const p of order) {
    const src = p.cover_image || p.gallery?.[0];
    if (!src || used.has(src)) continue;
    used.add(src);
    tiles.push({ key: `${p.id}-main`, src, title: p.title, slug: p.slug });
    if (tiles.length === MAX_TILES) return tiles;
  }

  const extras = order.flatMap((p) =>
    (p.gallery ?? []).filter((src) => src && !used.has(src)).map((src) => ({ key: `${p.id}-${src}`, src, title: p.title, slug: p.slug })),
  );
  for (const tile of random ? shuffle(extras) : extras) {
    if (used.has(tile.src)) continue;
    used.add(tile.src);
    tiles.push(tile);
    if (tiles.length === MAX_TILES) break;
  }
  return tiles;
}

export function PropertyShowcaseGallery({ properties }: { properties: ShowcaseProperty[] }) {
  // The server renders a fixed order; the browser shuffles it after loading,
  // so every visit shows a different mix without a hydration mismatch.
  const [tiles, setTiles] = useState(() => pickTiles(properties, false));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTiles(pickTiles(properties, true));
    setReady(true);
  }, [properties]);

  if (!tiles.length) return null;
  const layout = LAYOUTS[tiles.length];

  return (
    <section className="container-x py-12" aria-labelledby="showcase-heading">
      <h2 id="showcase-heading" className="section-title text-center">
        Property Showcase
      </h2>
      <ul className={cn("mt-10 grid gap-3 transition-opacity duration-500 md:grid-cols-12", ready ? "opacity-100" : "opacity-0")}>
        {tiles.map((tile, i) => (
          <li key={tile.key} className={cn("h-64 md:h-80", layout[i])}>
            <Link
              href={`/properties/${tile.slug}`}
              aria-label={`View ${tile.title}`}
              className="group relative block h-full overflow-hidden rounded-md focus-visible:outline-offset-4"
            >
              <Image
                src={tile.src}
                alt=""
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              {/* Always visible on touch screens; appears on hover/focus where a mouse is used */}
              <div
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 pt-16 transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
              >
                <span className="text-lg leading-snug font-medium text-white">{tile.title}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-700 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
