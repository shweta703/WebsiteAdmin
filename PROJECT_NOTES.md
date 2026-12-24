# Maithree website notes

Next.js 15 App Router, TypeScript, Tailwind CSS 3, Framer Motion, lucide-react, next/image. English only. Copy lives in `content/*.ts` and `content/*.json`. Do not invent facts. Photos of children need parental consent before publishing.

## Design system

Tokens are in `tailwind.config.ts`. Do not hard-code hex in components.

- Teal `#0E8388`, deep teal `#0B3C49` (text, headings, footer)
- Sunshine `#FFC857` for Donate buttons only, with deep teal text
- Coral `#F2674A` is decorative, never small text. No white text on yellow or coral.
- Sky `#4BA3D9`, team-sky `#0CB9F6` (Our Team photo tiles and lightbox image area only), leaf `#5FAF6E`, gold `#C98A00`
- Tints: cream `#FFF7EA`, butter `#FFF4D6`, mint `#E6F6F3`, peach `#FFEBE3`, sky tint `#E8F3FA`
- Ink tokens: `coral-ink`, `sky-ink`, `leaf-ink`, `gold-ink`, `sky-deep`
- Logo blue is a supporting accent, sampled as `#273C8B`, light `#4C5BC0` (focus rings), tint `#E8EBFA`. No periwinkle, lavender, or grey-blue.

Fonts: Poppins 600/700 headings, Noto Sans body, 18px base in `app/globals.css`. Open Sans is not loaded.

Motion is in `lib/motion.ts`: `fadeUp`, `stagger`, `scaleIn`, `slideInRight`. About 0.65–0.75s, easeOut, ~24px travel, `whileInView` once, transform and opacity only. `Providers` sets `reducedMotion="user"`.

## Spacing

Defined in `app/globals.css`.

- `.section-y`: py-10 mobile, py-12 from 768px, py-14 from 1024px. Used by page sections, the CTA band, and similar blocks.
- `.page-header`: pt-8 pb-8 mobile, pt-10 pb-10 from 768px. About, Programs, Our Team, Gallery, Our Supporters, Contact, and Donation.
- Heading-to-content gap is mb-6, then mb-8 from 1024px.
- Card and photo gaps stay about gap-6 to gap-8. Do not drop card padding below p-5.
- Homepage hero padding is `py-10` and `lg:py-14`.
- Sticky scroll sections keep their extra height: Why Choose (`md:min-h-[70vh]`) and About Journey (same). Only their outer padding uses `.section-y`.
- Programs has no anchor-pill row. Section ids `special-education`, `vocational-training`, `assisted-employment`, and `residential-care` remain. `.anchor-offset` is `scroll-margin-top: 9rem`.

## Shared layout

`app/layout.tsx`: sticky header, marquee, page, footer, floating Call and WhatsApp. Do not duplicate them in pages. `suppressHydrationWarning` is not on `<body>`.

- Header: white, thin border, logo left, text links, yellow Donate pill. Active item uses `usePathname` and a teal underline. Internal links use `next/link`. The logo is still a plain `<a href="/">`. Logo display height about 52px mobile / 68px from `lg`. Header bar `h-16` / `lg:h-20`. Items with `children` show a ChevronDown. The dropdown uses a `pt-2` hover bridge, closes after about 180ms, and opens on hover, keyboard focus, or the arrow. The label still goes to its page.
- Nav: Home, About (Our Team), Program (Gallery), Aakruti, Our Supporters, Contact. Gallery is not a top-level item and is not in the footer. On `/gallery`, Program is the active parent. Route for Our Supporters stays `/our-donor`.
- Marquee: Educate, Empower, Community Development. Measured-width loop, 35s, edge fade, pause on hover, still when reduced motion is on. It does not use `motionTokens.marqueeSpeed`.
- Footer: deep teal, 4px logo-blue top border. 4 columns desktop, 2×2 from `md`, 1 column on small screens. Address, email, phone, quick links, Facebook, YouTube, Instagram placeholder, WhatsApp. Bottom line: Copyright © 2026 maithree.org, Asteya Services (https://asteyaservices.com/, new tab).
- Floating buttons: Call `tel:+919840034825` and WhatsApp `https://wa.me/919840034825`, labeled pills. Call is hidden from 1024px up (`lg:hidden`); WhatsApp stays on every screen. Call is white with a teal border. WhatsApp is solid green. `z-50`.

## Routes

| Route | Status |
| --- | --- |
| `/` | Built. Hero video, Who We Are, six services, Impact, quote, sticky Why Choose, CTA. Three service cards link into `/program`. |
| `/about` | Built. Who We Are and Parental Counselling use two of our own yoga photos. Vision, Mission, and the other How We Do rows use original maithree.org photos. Partner logos are unchanged. |
| `/program` | Built. No pills row. Overview cards link to the section ids above. |
| `/gallery` | Built. See Gallery. `/gallery-2` redirects here (`next.config.ts`). |
| `/our-team` | Built. Executive leadership is three centred rows: (1) President / Secretary / Treasurer, (2) two Honorary Vice-Presidents, (3) Priya / Pandian / Usha then EC members. No hierarchy connector lines. Vocational is 3+3 from 768px; Residential heading and cards are centred. White rounded-2xl cards; circle sizes ~176 / 160 / 144px on desktop. Tagline under the H1: "12 individuals…". Optional `focus` / `bio` on leadership (supplied copy); `qualification` still empty for HR. Click-to-enlarge removed on this page. |
| `/aakruti` | Built. Brand story, philosophy photos, process, nine products, why cards, CTA. Product and shop links go to AakrutiLife.com. |
| `/our-donor` | Built (visible title Our Supporters). Partners in Impact, static logo wall (trimmed copies in `public/images/partners-wall/`, same order as About), CTA. |
| `/contact` | Built. Head office, why-contact cards, centre directories from `content/contact.ts` (copied from the original page). No form and no embedded map. |
| `/donation` | Built. Ways to Give rows, homepage Impact stats (Butter→Cream), CTA with Donate hidden and Reach out only. Payment URL is `donationPayment.url` in `content/donation.ts` (currently empty, so Donate Now buttons fall back to mailto). It can also be set in the admin panel under Donation page → Online payment link. |

## Live links

`lib/links.ts`. `external: true` keeps the live URL and opens a new tab (`rel="noopener noreferrer"`). Set `external` to false to use `internal`.

| Key | Now | Later |
| --- | --- | --- |
| aakruti | `/aakruti` (`external: false`) | `/aakruti` |
| ourDonor | `/our-donor` (`external: false`) | `/our-donor` |
| contact | `/contact` (`external: false`) | `/contact` |
| donate | `/donation` (`external: false`) | `/donation` |
| gallery | `/gallery` (`external: false`) | `/gallery` |
| program | `/program` (`external: false`) | `/program` |

Aakruti is an internal page. The header, footer, homepage service card, and About “Visit Aakruti” link use `/aakruti` in the same tab. Shop and product buttons open https://aakrutilife.com/ in a new tab.

## Gallery

Data: `content/gallery.ts` (typed) and `content/gallery.media.json`. Originals: gitignored `raw-gallery`, from maithree.org uploads (the unsuffixed file when it was larger than `-scaled`). Grid WebP quality 90, long edge up to 1200px, in `public/images/gallery/`. HD quality 92, long edge up to 2000px, in `public/images/gallery/hd/`. No upscaling. The 12 `/raw-photos` classroom WebPs were removed from this folder.

Albums, with counts: Maithree Students 17, Vocational Photo 23, Annual Day 2023 16, Annual Day 2025 6, Sports Day 2023 6, Sports Day 2024 5, Sports Day 2025 9. The live page repeats Sports Day 2023 with the same six files; they are stored once. Vocational Photo is not empty. Captions are empty. Alt text does not name anyone.

UI: `components/gallery/GalleryHeader.tsx`, `components/gallery/GalleryGrid.tsx`. Equal 4/3 tiles (`object-cover`, `center 30%`): 2 columns, then 3 from 640px, 4 from 1024px, 5 from 1280px. Album pills wrap, stay sticky under the header (`top-14` / `md:top-16`) on a solid cream bar, and keep `?album=`. The lightbox still opens the uncropped HD photo.

`components/Lightbox.tsx` is shared by Gallery (and available to other pages). Our Team no longer opens a lightbox. HD uses a plain `<img>` so Next does not recompress it.

## Images

- WebP quality 90 for large photos. Team cards 88. HD 92. Never below 85. Never upscale. `next.config.ts` allows qualities 75, 88, 90, 92. Large photos use `quality={90}`.
- Audit: `node scripts/audit-images.mjs` flags files under 2× their width on a 1440px screen. Rebuild: `node scripts/reprocess-images.mjs`.
- Nine portraits have HD files in `public/images/team/hd/` (from `/raw-team-hd`): dr-k-prabakar, p-john-rajkumar, pandian, r-kumar, subramani-j, annapoorani, r-bala-krishnan, ahmed-sirajjudeen, vijay-pratap. Other portraits remain card-only (305–487px originals). Our Team does not open them in a lightbox.
- Team photo backgrounds are solid `#0CB9F6` (`team-sky` in `tailwind.config.ts`). Offline script: `scripts/team-backgrounds.py` (rembg birefnet-portrait + alpha matting; original RGB kept; blue canvas). Cut-outs in `/raw-team-cutouts`. Contact sheet: `scripts/out/team-before-after.png`. To add a new member: drop the original into `/raw-team` (and HD into `/raw-team-hd` if ≥900px wide), run `python scripts/team-backgrounds.py`, review the contact sheet, then keep or discard.
- Team circle framing: `TEAM_PHOTO_SCALE` (default 1.2) zooms in with `object-cover` and `transform-origin: center top` so source shoulder cuts fall outside the circle. Per-person `zoom` / `x` / `y` overrides live on each entry in `content/team.ts`. Zoom-out framing was removed. Reduced zooms for eight people whose heads were clipped in the new circle sizes (see `content/team.ts`).
- Optional `focus` and `bio` on each person in `content/team.ts` (leadership copy supplied; others empty). Optional `qualification` still awaits HR. Cards render those lines only when set. Hierarchy connector lines were removed. Mrs. Priya Rajkumar’s designation is “Head, Operations” (was “Head, Technical Services”). Mr. P. John Rajkumar’s portrait was replaced from `raw-team/p-john-rajkumar-new.jpeg`, then AI-outpainted so both suit shoulders are complete on team-sky `#0CB9F6` (framing `zoom: 1.28`, `x: 0`, `y: 2`). Helper: `scripts/outpaint-john-shoulder.py`.

- Raw folders `raw-photos`, `raw-team`, `raw-team-hd`, `raw-team-cutouts`, `raw-program`, `raw-gallery`, `raw-aakruti`, and `raw-about` are local-only. They are gitignored via `raw-*/` and listed in `.vercelignore`. Do not serve them from `public`.
- About page photos: `about-1.webp` and `about-2.webp` are the original maithree.org photos. Who We Are uses `who-we-are.webp` and Parental Counselling uses `parental-counselling.webp`, both processed from `/raw-photos`. The other How We Do rows reuse programme and Aakruti photos. Partner logos were not changed.
- Hero: `public/videos/hero-video.mp4` and `hero-poster.jpg`. Quote photo is `public/images/classroom.jpg` (1024×683), not a 300×200 file.
- Partner logos stay in original colour. Named: Chola, Arche, TechM, PIP. Numbered files and `2026-*` copies still need names and duplicate cleanup.

## Open items

- Centre count: homepage says 17+, About Journey says 18 satellite centres. Why Choose says 3600+ people; other stats say 540+.
- Instagram URL is empty. Confirm +91 98400 34825 is on WhatsApp.
- Name numbered partner logos and remove duplicates.
- Tamil needs a native speaker. Have Maithree approve simplified wording before launch.
- Copy already fixed: “Where We Stand”, “parent-driven NGO in Chennai”, “Honorary Treasurer”.
- Instagram URL is still empty. The footer still says “link coming soon” until a URL is provided.
- Dev overlay on `/` can show a hydration warning from `data-cursor-ref` on the mobile menu button. Cursor’s browser injects that attribute. It is not in the source.

## Commands

Node is not on the default PATH. Prefix with `C:\Users\A086\AppData\Local\node-portable\node-v24.20.0-win-x64`.

```bash
npx tsc --noEmit
npm run build
npm run dev
```

`npx tsc --noEmit`, `npm run lint`, and `npm run build` passed on 21 Oct 2026. Do not run `npm run build` while `npm run dev` is using `.next`; it removes `routes-manifest.json` and the dev server starts returning 500 until it is restarted.

## Cleanup and deploy

Moved to `C:\Users\A086\Desktop\maithree-cleanup-backup\`: `components/palette.ts` and `public/images/hero-performance.jpg`. Deleted `tsconfig.tsbuildinfo` (TypeScript recreates it). Removed the unused `ourTeam` export, the unused `programNav` list, and the old `.gallery-justified` CSS. `raw-*` folders stay on this computer only.

`metadataBase` uses `NEXT_PUBLIC_SITE_URL`, or `https://maithree.org` when that variable is unset. Canonical and Open Graph URLs are relative (`./`) so they resolve from that base. The other lockfile Next.js was seeing is `C:\Users\A086\package-lock.json`. It was not changed. `outputFileTracingRoot` is this project folder.

### Deploy to Vercel

1. Create a Git repository and push it to GitHub. `raw-*` is ignored, so those folders are not uploaded.
2. Import the repository in Vercel. Framework: Next.js. Build command: `npm run build`.
3. No environment variables are required. Set `NEXT_PUBLIC_SITE_URL` later if the public domain is not `https://maithree.org`.
4. Add the custom domain when it is ready.
