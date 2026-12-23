# HQP — BEYOND THE ORDINARY
## Shared design contract (Preview v6; opening lifecycle updated 2026-12-24)

The opening lifecycle requirements in root `AGENTS.md` are the current binding contract. Other visual and historical details below describe the original Preview v6, not a requirement to revert later approved design changes.
- Chapter 01: BREAK THE STANDARD / posting. City, routes and verified distribution information.
- Chapter 02: CONTROL THE FIELD / app. Actual screenshots, large readable devices, workflow-led presentation.
- Chapter 03: CREATE THE EXPERIENCE / studio. Its design demo and opening now use THE ART OF IMPACT: NOCT, a fictional collectible-lighting brand, with interactive FORM / MATERIAL / SPACE views and an extended editorial website.
- Black #030609; charcoal #0b1219; paper #ecf3f7; muted #a7bacb; blue #286ff0; ice #b5e1ff; gold #b7a27a only as a secondary legacy accent.
- Identical brand-system.css in both repositories. Three-chapter navigation at header/footer; no store, contact, SEO or customer-system URLs replaced.
- Japanese headings 600, body 400, labels 500, CTA 600. Static OFL Noto instances avoid WebKit variable-weight bugs. Font subsets cover all three pages; rebuild with scripts/build-service-fonts.py SOURCE_TTF_DIR POSTING_REPO after copy changes.
- Layout: max 1440px, gutter clamp(24px,6vw,100px), restrained 1px rules, section spacing 75px mobile / 110–120px desktop. Pricing remains directly visible.
- Motion: finite 8.7–11.8s openings plus 550–650ms fade, skip/Escape, keyboard focus trap and original inert/overflow restored. Native image/SVG rendering; no Canvas/WebGL or new animation library.
- Auto-play exactly once on fresh entry (including new tab and navigation between the public service pages), or a deliberate reload at the page top without restoration. Manual replay remains available. Never auto-play on back/forward, BFCache restoration, a deep reload, hash navigation, scrolling/interacting, rotation/resize, viewport changes or returning from a hidden/background tab. Reduced motion and failed asset decoding leave the ordinary page usable.
- Chapter links use clean URLs. Preserve the native scroll and focus restoration, including anchor and history restoration (focus returns with preventScroll). BFCache pageshow, pagehide and visibility changes must not restart the opening; cancel an in-flight/pending opening on suspension or departure and release all curtain/overflow/inert/focus locks. Per-page saved reading position and navigation type identify restoration, with a once-per-presentation guard and cancellation of stale async starts. Before deployment, pass the mobile lifecycle regression checks in root `AGENTS.md`.
- Scroll effects run only on scroll/resize in requestAnimationFrame for visible scenes. No scrolling interception. App desktop sticky display follows real feature panels; mobile retains native horizontal galleries and touch/keyboard operation.
- Preview aliases: hqp-posting-brand-preview.vercel.app and hqp-studio-brand-preview.vercel.app. These are Preview-only aliases; Vercel Authentication stays enabled. Authorized Vercel login is required; no public protection-bypass token is published.
## Asset provenance
- brand-city.webp: generated fictional Japanese residential city; all presentations label it as an illustrative generated scene, never as an actual delivery area.
- brand-basalt.webp: generated decorative basalt surface; no claims about real work.
- public/brand/noct-sculpture.webp, noct-material.webp and noct-gallery.webp: generated fictional lighting objects, material details and gallery. Explicitly labeled design demo, not real products or client work. The former YŌHAKU component styling and asset are removed.
- NOCT sources are native 1024x1536 (sculpture) and 1536x1024 (material/gallery), WebP q94. City and basalt remain native 1536x1024, q90/q93. No source enlargement or image text rasterization. NOCT keeps the main sculpture contained and uses independently composed editorial photos; real app UI always uses contain / intrinsic aspect ratio.
- Existing HQP logo, screenshots, prices, claims, SEO and analytics remain the original assets/data.
- Design research: https://the-tawaraya.jp/ (composition, pauses and negative space only; no logo, copy, image or proprietary sequence reused).
## Scope of certification
Design Preview verification is separate from the repository Reality Gate for production business operations. No production deployment, real payment, email or customer-data mutation is part of this task.
- Mobile stone/city openings are capped at 340 CSS px high, keeping the crop within 1024 source pixels at DPR 3; app and studio openings retain their own portrait-oriented staging.

## v5 specifics
- App process numerals retain a 50px font but replace the obsolete 44px badge with an auto-sized block, nowrap and a reserved 1.1em line. Grid cells align through normal document flow, not z-index. Japanese heading phrases stay intact; mobile stacks the three steps.
- NOCT is native HTML/React/CSS, not a flattened site screenshot. Accessible buttons switch actual photograph, caption and Japanese concept text. Keyboard interaction and reduced motion are supported. The same component serves opening, Hero and expanded body; the body adds material and spatial chapters.
- Opening: structure from 0.45s, layers from 0.8s, complete at 3.4s, held until 8.5s, title at 9s, exit at 11.8s. The opening demo is inert; skip remains the only focus target. Replay is available independently of visit history. Short screens use a compact composition.
- Asset prompts, dimensions, rights context and output paths: NOCT_DEMO_ASSETS.json in the studio repository. No photo or proprietary design was copied from the research reference.
