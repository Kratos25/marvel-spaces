# Fixed website images

These images are part of the website design, not managed from the admin panel.
To replace one, save the new file **with exactly the same name** in `public/images/`
(or `public/` for the logo) and redeploy. No code changes are needed.

Property photos and homepage slider images are **not** listed here — upload those in
the admin panel (Properties and Homepage slider).

## Rules for every file

- **Format:** JPG for photos (`.jpg`, lowercase). Keep the exact file name, including `.jpg`.
- **Size:** at least the width below; the shape (aspect ratio) matters more than exact pixels.
- **File size:** under 500 KB where possible (export at ~80% JPG quality). Next.js makes
  smaller WebP copies automatically, but a smaller original uploads and builds faster.
- **No text inside photos** — headings on the site are real text, so they stay sharp and searchable.

## Logo

| File | Where it appears | Recommended size | Notes |
|---|---|---|---|
| `public/logo.svg` | Header, footer, admin login, browser tab icon | SVG, about 170 × 44 | SVG keeps it sharp. If you only have PNG, save as `logo.png` and ask the developer to switch the file name. |

## Home page

| File | Where it appears | Recommended size | Shape |
|---|---|---|---|
| `hero-1.jpg` | Hero slider background, shown **only when no slides are added** in the admin panel | 2400 × 1200 | 2 : 1 landscape |
| `about-building.jpg` | "About Marvel Spaces" section, left photo (tall building) | 800 × 1000 | 4 : 5 portrait |
| `about-villa.jpg` | "About Marvel Spaces" section, right photo (villa) | 1000 × 1000 | Square |
| `tamhini-1.jpg` | "Tamhini Valley Properties", large photo | 1600 × 1000 | 16 : 10 landscape |
| `tamhini-2.jpg` | "Tamhini Valley Properties", small photo (top right) | 900 × 600 | 3 : 2 landscape |
| `tamhini-3.jpg` | "Tamhini Valley Properties", small photo (bottom right) | 900 × 600 | 3 : 2 landscape |
| `layout-map.jpg` | "A Countryside Lifestyle" full-width site layout / aerial map | 2400 × 900 | Wide panorama |
| `cta-banner.jpg` | "Experience Tamhini Valley in Person" banner (also on About page) | 2000 × 600 | Wide banner, subject on the right — the left side is darkened for text |

## About page

| File | Where it appears | Recommended size | Shape |
|---|---|---|---|
| `about-1.jpg` | Top photo row, 1st | 700 × 900 | Portrait |
| `about-2.jpg` | Top photo row, 2nd | 700 × 900 | Portrait |
| `about-3.jpg` | Top photo row, 3rd | 700 × 900 | Portrait |
| `shop-act.jpg` | Small thumbnail of the Shop Act licence certificate | 300 × 300 | Square |
| `vision-1.jpg` | "Our Vision", left photo | 900 × 800 | Near square |
| `vision-2.jpg` | "Our Vision", right photo | 900 × 800 | Near square |
| `core-competencies.jpg` | "Core competencies" full-width photo | 2000 × 800 | Wide landscape |

## Not in this folder any more

- **Property Showcase** (Home and About) now uses photos from published properties in the
  admin panel, so the old `showcase-1.jpg` … `showcase-5.jpg` files were removed.

## Where the names are set

All paths above are listed in `src/config/content.ts` (`images`). Only change that file if
you want to **rename** a file; replacing a file with the same name needs no code change.
