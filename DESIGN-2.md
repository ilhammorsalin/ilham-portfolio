# DESIGN.md: Ilham Morsalin Portfolio (HUXLEY-inspired, motion-verified)

> **Agent instructions:** read this whole file, then build **phase by phase** (Section 17). Stop after each phase and show me what changed. Do not build everything at once. Finish Phase 1-2 and the first featured project before moving on.

---

## 1. Goal

A cinematic, black-void, editorial portfolio that moves like the reference site: heavy on atmosphere and a few signature interactions, light on decorative animation.

Positioning line: **Ilham Morsalin, Computer Science student building software, interactive experiences, and intelligent systems.**

Not: neon cyberpunk, matrix rain, glowing buttons, glassmorphism, or a card-grid developer site.

**Hard rule:** borrow patterns (pacing, layout logic, interactions). Do NOT copy HUXLEY artwork, copy, branding, or source code.

## 2. How to read the specs (confidence tags)

| Tag | Meaning | Rule |
|---|---|---|
| `[observed]` | Seen in a screen recording of the reference site | Follow closely |
| `[estimate]` | Approximated from video (timings, easings) | Use as the starting value, tune by eye |
| `[ours]` | Our own design, not from the reference | Allowed where the reference has no equivalent |
| `[verify]` | Unknown; check in DevTools | See Section 13 |

Priority when values conflict: observed > estimate > ours.

**Key finding from the recording:** the reference does almost no per-element entrance animation. Most sections simply scroll at 1.0x. Its signature motion is a small set of patterns (Section 7). Do not add fade-up/clip reveals everywhere.

## 3. Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- GSAP + ScrollTrigger, Lenis
- Framer Motion: only for small UI transitions (dropdowns, menu)
- Three.js / R3F: optional, hero background only (a looping video is an acceptable substitute)
- Deploy: Vercel

## 4. Routes

```
/        narrative homepage
/work    full archive (later)
/about   longer story (later)
```

## 5. Structure and mapping to the reference

| # | Our section | Reference section it mirrors |
|---|---|---|
| 01 | Hero (`ILHAM` wordmark) | Hero with `HUXLEY` wordmark |
| 02 | Intro statement | "THE HUXLEY SAGA" statement |
| 03 | Featured work: Ayoto, Ritorshi | Featured media cards (The Oracle, Huxley) |
| 04 | About banner | Story banner |
| 05 | What I Build (selector) | Characters showcase |
| 06 | Toolkit (static rows) | n/a `[ours]` |
| 07 | Journey (date rows) | Events list |
| 08 | Currently Building | n/a `[ours]` |
| 09 | Metrics (odometer) | Stats counter |
| 10 | More Work: banner + 3-card grid | Books banner + product grid |
| 11 | Proof / quotes (optional) | Press quotes carousel |
| 12 | Contact + footer | Closing quote + footer |

## 6. Design tokens

Put in `tailwind.config` and CSS variables first.

| Token | Value | Note |
|---|---|---|
| bg-0 | #000000 | continuous void background `[observed]` |
| bg-1 | #0A0A0A | |
| surface | #111111 | |
| text-primary | #FFFFFF | wordmark and invert-fill color `[observed]` |
| text-secondary | #929292 | |
| text-muted | #555555 | |
| hairline | rgba(255,255,255,0.15) | 1px section/row dividers `[observed]` |
| button-fill | #E5E5E5 | CTA hover fill `[observed]` |
| accent (flare) | #B52A22 | `[ours]` red micro-dose — indicator dots, status marks only (~3% of UI) |
| accent-bright (flare-bright) | #E04435 | `[ours]` red micro-dose — metric suffixes (`+`, `%`), hover highlights |

### Red accent (flare) — usage rules `[ours]`

The palette is black-and-white first. Red is a **controlled micro-dose** (≈3 % surface area) — just enough to draw the eye without breaking the monochrome authority.

| Element | Allowed | Not allowed |
|---|---|---|
| Eyebrow indicator dots (`.flare-dot`, 6 px) | `accent` bg | Dots larger than 8 px |
| Metric suffixes (`+`, `%`, `K`) | `accent-bright` text | Suffix in white |
| Optional hover highlight on a single interactive element | `accent-bright` text/border | Full background fill in red |
| Section backgrounds | — | Any red fill |
| Headlines, titles, body text | — | Red text on headings or paragraphs |
| Borders, dividers | — | Red borders |
| CTA buttons | — | Red button background |

**Hard rule:** if red is visible from across the room, there is too much of it. Keep it scarce: one 6 px dot per eyebrow, one colored suffix character per metric.

CSS token names in `globals.css`: `--color-flare` (#B52A22), `--color-flare-bright` (#E04435). Tailwind classes: `bg-flare`, `text-flare-bright`, `.flare-dot`.

**Typography `[ours]`:** display Archivo Narrow (fallbacks Bebas Neue, Oswald); body Inter. Labels 10-12px uppercase, letter-spacing 0.15em. Section titles 7-10vw; project titles 5-8vw; body 16-20px.

**Motion tokens:** hover micro 150-200ms; UI 300-500ms; cinematic 1000-1600ms. Default ease `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). Secondary ease `cubic-bezier(0.25, 1, 0.5, 1)` for hovers. No bounce, elastic, or overshoot.

## 7. Motion patterns (the whole animation vocabulary)

Every animation must be one of these. Anything else needs a strong reason.

| ID | Pattern | Values | Tag |
|---|---|---|---|
| A | Inertial smooth scroll (Lenis) | lerp ~0.09; input lag 0.15-0.25s; settle 0.4-0.6s | `[estimate]` |
| B | Glyph opacity stagger | per-letter opacity 0->1, out of order, 0.6-1.2s each, expo-out | `[observed]` |
| C | Inset-to-full-bleed expand | card width ~68vw -> 100vw, ~0.4s expo-out, then caption fade-in 0.3s | `[observed]` shape, `[estimate]` timing |
| D | Invert-fill hover | bg transparent -> #FFF, text -> #000, arrow badge appears, 0.15-0.2s, reverses on leave | `[estimate]` |
| E | Horizontal slide + text crossfade | media x ±100% -> 0 in 0.45s expo-out; text opacity crossfade 0.25s | `[estimate]` |
| F | Odometer digit roll | clipped digit columns, y ±100% -> 0, 1.0s expo-out, 0.05s stagger per digit, plays once | `[estimate]` |
| G | Sticky overlap | hero wordmark stays at top ~44px while hero background scrolls up at 1.0x, overlaps next section, then releases | `[observed]` |
| H | Slow text parallax | text block moves ~0.85x scroll vs 1.0x background (~30-50px offset) | `[estimate]` |
| I | Crossfade carousel | quote opacity 0->1 + y 12->0, 0.45s `cubic-bezier(0.22,1,0.36,1)`; background crossfade 0.5-0.6s; active pagination pill 12px -> 32px in 0.3s | `[estimate]` |

**Default for everything else:** no entrance animation; element scrolls in at 1.0x with the page.

## 8. Global behavior

- **Backdrop:** continuous `#000` void; sections separated by crisp 1px hairlines `[observed]`.
- **Navigation:** fixed, `top:0`, ~36px tall, full width, `#000` background. Fades in with the hero on load. It does **not** hide on scroll or change height `[observed]`. Items: ILHAM/ (left), Home, Work, About, Contact, social icons (right).
- **Mobile menu / dropdown:** unobserved `[verify]`. Build a simple full-screen overlay `[ours]`: items fade/slide in (y 60 -> 0, opacity 0 -> 1, 0.07s stagger), reverse on close.
- **Cursor:** standard OS cursor. Do not build a custom cursor (see Section 14).
- **Reduced motion:** honor `prefers-reduced-motion`. Disable B, C, F, G, H and Lenis; keep instant or opacity-only changes.

## 9. Section specs

### 01 Hero
- Layout: full-bleed looping background video/scene; oversized `ILHAM` wordmark (~94vw wide, ~22vh tall) anchored at `top: ~44px` just under the nav; bottom-left label `COMPUTER SCIENCE STUDENT / DEVELOPER`; bottom-right `SCROLL TO EXPLORE` + scroll icon `[observed]` (shape).
- Wordmark is one line of 5 glyphs (the reference has 6). Full name `ILHAM MORSALIN` appears in the intro `[ours]`.
- **Load sequence** `[observed]` shape, `[estimate]` timing:
  1. 0-1.0s solid `#000`.
  2. 1.0-1.4s hero canvas and nav fade in (opacity 0->1, 0.4s, `cubic-bezier(0.25,1,0.5,1)`), bottom labels fade in with them.
  3. Glyph reveal (Pattern B), expo-out, fixed delays (not random). Reference order was 3rd, 1st, 6th, 2nd, 5th, 4th glyph; ours:

| Glyph | Delay from sequence start | Duration |
|---|---|---|
| H (3rd) | 0.0s | 1.2s |
| I (1st) | 0.4s | 1.2s |
| M (5th) | 1.0s | 1.0s |
| L (2nd) | 1.4s | 0.8s |
| A (4th) | 2.0s | 0.6s |

  4. Wordmark ends fully opaque `#FFF` over the looping background, which cuts between clips every few seconds.
- **Scroll (Pattern G):** background and bottom labels scroll up at 1.0x; wordmark stays pinned at `top: ~44px`, overlapping the intro section, then releases and scrolls off. Implement with `position: sticky` or a ScrollTrigger pin; the wordmark is `z-index` above the intro.
- No scale/blur/recede effect on scroll (that was in an earlier draft, removed).

### 02 Intro statement
- Large headline statement + short body: "Ilham Morsalin, Computer Science student at BRAC University, focused on web development, interactive experiences, and AI/ML." `[ours]` copy.
- No entrance animation; scrolls in at 1.0x `[observed]`.

### 03 Featured work: Ayoto, Ritorshi
- Each card: media frame enters inset (~68vw, centered, black side margins), then expands to 100vw as it reaches viewport center (Pattern C). Recommend a scrubbed ScrollTrigger tween (start `top 80%`, end `center center`); confirm in Section 13 item 3.
- Caption at bottom-left (`left: ~40px`, `bottom: ~40px`): project name, one-line description, `[ VIEW PROJECT ]` button with invert-fill hover (Pattern D). Caption fades in (0->1, 0.3s) after the frame is expanded.
- Click navigates to the project page; no overlay expansion by default.

### 04 About banner
- Full-bleed background, centered `ABOUT` title, short paragraph, `[ MORE ABOUT ME ]` CTA. Background at 1.0x, text block at ~0.85x (Pattern H).

### 05 What I Build (selector)
- Mirrors the reference's character showcase. Not scroll-pinned; the user stops scrolling and interacts.
- Layout: large portrait/visual panel + text panel + bottom thumbnail strip (one thumbnail per capability: Web Experiences, Interactive/3D, AI/ML, Software Systems) + a segmented indicator bar under the visual.
- Interaction (Pattern E): clicking a thumbnail slides the visual horizontally (`x: ±100% -> 0`, 0.45s expo-out); title, description, and metadata crossfade (0.25s); active thumbnail gets a 2px solid white border (0.2s). Arrow controls and optional auto-cycle follow the same slide (0.4s).

### 06 Toolkit `[ours]`
- Static hairline-separated rows in large type, no entrance animation, no skill bars.
  - Languages: Java, JavaScript, Python, HTML, CSS
  - Frameworks: React, Next.js, Node.js, Express, Tailwind
  - Tools: Figma, GitHub, Vercel, VS Code

### 07 Journey
- Reference pattern: events list. Large date-numeral rows (e.g. `2024`) separated by hairlines, scroll in at 1.0x with no stagger `[observed]`.
- Row hover (Pattern D): date block and description invert to white bg / black text, arrow badge `↗` appears, 0.15s.
- Content must be factual (Section 12). Draft rows: BRAC University CS (2024), first major projects, client work + AI/ML + 3D (2026), BSc expected (2027).

### 08 Currently Building `[ours]`
- Static: tags (AI/ML, Full-stack systems, Interactive web, Research) and the statement "I'M CURRENTLY TURNING SOFTWARE INTO EXPERIENCES."

### 09 Metrics (odometer)
- 3-4 stats in a hairline-bordered row. On entering the viewport (`top ~85%`) the digits roll (Pattern F) to final values, once. Final values must come from verified numbers (Section 12). Remove the section if nothing can be verified.

### 10 More Work: banner + grid
- Banner: full-bleed image, centered `WORK` heading, paragraph, `[ SEE ALL WORK ]` CTA. The banner image may have a subtle looping glitch/chromatic displacement on a focal area (video or shader, `[verify]`); optional.
- Grid: 3 columns (Focus Ritual, Digital Fridge, Bidroher Prohor). Scrolls in at 1.0x, no stagger `[observed]`. Each card has a bordered CTA (`VIEW PROJECT`) that fills to `#E5E5E5` with `#000` text on hover, 0.2s (Pattern D).

### 11 Proof (optional)
- Only if real quotes/testimonials exist. Never fabricate quotes.
- Full-viewport crossfade carousel over background images with a subtle circular HUD ring (opacity ~0.25) (Pattern I), bottom-center pagination pills. Autoplay vs manual `[verify]`; default to manual with optional 5s autoplay.

### 12 Contact + footer
- Large statement: "HAVE A PROJECT IN MIND? LET'S BUILD SOMETHING." `EMAIL ME ↗` mailto CTA with invert-fill hover. No contact form initially.
- Footer: huge `ILHAM` wordmark (~100vw), 4-column link grid, newsletter input optional, © 2026. All scroll in at 1.0x, no entrance animation `[observed]`.

## 10. Timing summary

| Element | Trigger | Property | From -> To | Duration | Easing | Stagger | Tag |
|---|---|---|---|---|---|---|---|
| Hero canvas + nav | page load (after 1.0s black) | opacity | 0 -> 1 | 0.4s | (0.25,1,0.5,1) | none | observed |
| Hero glyphs | after canvas | opacity | 0 -> 1 | 0.6-1.2s | (0.16,1,0.3,1) | 0.4-0.6s, non-linear | observed |
| Lenis scroll | wheel | scrollY | n/a | 0.4-0.6s settle | (0.16,1,0.3,1) | none | estimate |
| Hero wordmark | scroll | sticky top 44px | pinned -> released | ~1.2s of scroll | linear (1x) | none | observed |
| Featured card | scroll to center | width | 68vw -> 100vw | 0.4s | (0.16,1,0.3,1) | none | observed |
| Featured caption | after expand | opacity | 0 -> 1 | 0.3s | ease-out | none | estimate |
| About text block | scroll | y parallax | ~0 -> -40px (0.85x) | scrubbed | linear | none | estimate |
| Selector visual | thumbnail click | x | ±100% -> 0 | 0.45s | (0.16,1,0.3,1) | none | estimate |
| Selector text | thumbnail click | opacity | 0 -> 1 | 0.25s | (0.25,1,0.5,1) | none | estimate |
| Quote slide | timer/pagination | opacity, y | 0->1, 12px->0 | 0.45s | (0.22,1,0.36,1) | none | estimate |
| Pagination pill | slide change | width | 12px -> 32px | 0.3s | ease-out | none | estimate |
| Row / button hover | pointer | bg, color | invert | 0.15-0.2s | (0.25,1,0.5,1) | none | estimate |
| Stats digits | viewport top 85% | y | ±100% -> 0 | 1.0s | (0.16,1,0.3,1) | 0.05s / digit | estimate |
| Dropdown (if any) | click | opacity, scaleY | 0->1, 0.95->1 | 0.2s | (0.25,1,0.5,1) | none | estimate |

## 11. Responsive and performance

| Breakpoint | Behavior |
|---|---|
| 1440+ | Full experience |
| 1024-1439 | Smaller type; keep all patterns |
| 768-1023 | Drop Pattern G and H if janky |
| <768 `[ours]` | Recompose, don't shrink: hero 100svh, wordmark ~90vw, featured cards stack with no width-expand, selector becomes swipeable, grid 1 column |

- `next/image` everywhere; `priority` only on hero assets. Load hero -> first featured card -> lazy load the rest.
- Export images AVIF/WebP at 1280px+; hero video compressed and `muted playsInline loop`.
- Target Lighthouse performance 90+ desktop; test on a real phone.
- Any Three.js scene is lazy-loaded with a static image fallback.

## 12. Content to verify before publishing

Projects live in `lib/projects.ts`, never hardcoded in components:

```ts
export const projects = [
  {
    number: "01",
    title: "Ayoto",
    category: "Luxury Furniture",
    featured: true,
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    description: "...",
    image: "...",
    liveUrl: "...",
    githubUrl: "...",
    metric: "TODO: verify"
  }
]
```

Verify with the owner (from an AI-written draft, not confirmed): metrics (Ayoto "500+ new recurring customers", Ritorshi "75% average scroll depth", Focus Ritual "20+ monthly users"); the "2022 started exploring software" milestone; email `ilhammorsalin@gmail.com` and GitHub `github.com/ilhammorsalin`; descriptions, roles, live URLs, GitHub links for all five projects.

## 13. Open items to verify in DevTools (from the reference)

1. Hero glyph stagger: fixed delays or randomized (`Math.random()`)? (We use fixed.)
2. Exact Lenis config: inspect `window.lenis` or the bundle for `lerp` / `duration`.
3. Featured card expansion: scrubbed (`scrub: true`) or one-shot at a threshold? (We use scrubbed.)
4. Quote carousel advance: autoplay timer or scroll-driven?
5. Nav `PRODUCTS` dropdown and cart drawer: not recorded; inspect transitions directly.
6. Books banner glitch: baked video or WebGL shader?

Replace any matching `[estimate]` value with the DevTools value when found.

## 14. Optional extras (not in the reference; default OFF)

Add only after everything else is done, one at a time, and only if they help. Each is `[ours]`.

- Custom cursor (the reference uses the OS cursor)
- Film-grain overlay (opacity 0.025-0.04)
- Loader screen with progress bar (the reference just fades from black)
- Mouse-driven image parallax (±12px)
- Hide-on-scroll navigation (the reference nav is always visible)
- Click-to-expand project overlay
- Horizontal pinned project scroller
- Clip-path line reveal on the intro headline
- Alternating slide-in for toolkit rows

## 15. File structure

```
app/            page.tsx, work/page.tsx, about/page.tsx
components/
  navigation/   Navbar.tsx, MenuOverlay.tsx
  hero/         Hero.tsx, HeroScene.tsx, GlyphWordmark.tsx
  intro/        Intro.tsx
  featured/     FeaturedCard.tsx
  banner/       Banner.tsx
  selector/     CapabilitySelector.tsx
  toolkit/      Toolkit.tsx
  journey/      JourneyRows.tsx
  metrics/      Odometer.tsx, Metrics.tsx
  workgrid/     WorkGrid.tsx, WorkCard.tsx
  proof/        QuoteCarousel.tsx
  contact/      Contact.tsx
  footer/       Footer.tsx
lib/
  animations/   glyphStagger.ts, insetExpand.ts, invertFill.ts, slideSwap.ts, odometer.ts, stickyOverlap.ts
  projects.ts
```

## 16. Conventions

- One file per motion pattern in `lib/animations/`, named after Section 7. No one-off magic numbers in components.
- Initialize Lenis once in the root layout; sync with `lenis.on('scroll', ScrollTrigger.update)`.
- Use `gsap.context` and clean up all triggers/tweens on unmount.
- All motion respects `prefers-reduced-motion`.
- Keep components small and typed; no `any`.

## 17. Build order

1. **Phase 1:** tokens, fonts, Tailwind config, fixed 36px nav, hairline dividers.
2. **Phase 2:** hero (video/scene, glyph stagger, sticky overlap), Lenis. **Stop and review.**
3. **Phase 3:** intro, Ayoto featured card with inset-to-full-bleed expand. Polish before continuing.
4. **Phase 4:** Ritorshi card, About banner, What I Build selector.
5. **Phase 5:** Toolkit, Journey, Currently Building, Metrics.
6. **Phase 6:** More Work grid, Proof (if real quotes), Contact + footer.
7. **Phase 7:** mobile recomposition, performance, accessibility, reduced motion.
8. **Phase 8:** DevTools verification (Section 13), then optional extras (Section 14).

## 18. Acceptance checklist

- [ ] Tokens match Section 6; red accent (flare) stays under ≈3% of the UI — only on eyebrow dots and metric suffixes
- [ ] Hero: 1.0s black, fade-in, out-of-order glyph reveal, sticky overlap on scroll
- [ ] Only Section 7 patterns used; everything else scrolls at 1.0x with no entrance animation
- [ ] Nav is fixed and never hides; OS cursor
- [ ] Featured cards expand 68vw -> 100vw with bottom-left caption
- [ ] Selector slides horizontally with text crossfade and 2px active border
- [ ] Odometer plays once; only verified numbers shown
- [ ] Invert-fill hover on rows and CTAs
- [ ] Projects render from `lib/projects.ts`
- [ ] Mobile recomposed; reduced motion honored
- [ ] Lighthouse 90+ desktop
- [ ] Section 12 verified; Section 13 checked
- [ ] No HUXLEY assets, copy, or code reused
