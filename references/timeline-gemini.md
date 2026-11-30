# MOTION SPECIFICATION — HUXLEY `/story`: `HISTORY` to `STORY TIMELINE` (`00:04.800` – `00:14.200`)

**Target Stack:** GSAP, ScrollTrigger, Lenis

**Isolated Segment:** `00:04.800` – `00:14.200` (`HISTORY` divider entry through `STORY TIMELINE` entry)

## 1. SEGMENT ENTRY STATE (`00:04.800`)

* **`00:04.800`:** The `#000000` `HISTORY` header band (`height: ~18vh`, bordered top and bottom by `1px` rules at `rgba(255, 255, 255, 0.2)`) enters from the bottom edge of the viewport (`y: 100vh`), pushing upward over the hero section `[observed]`.

* **Initial Cold-Load Sequence:** `[unclear]` (this isolated segment begins mid-scroll as the `HISTORY` divider enters).

## 2. SMOOTH SCROLL FEEL

* **Smoothing & Inertia:** Smoothed/inertial wheel scrolling consistent with Lenis (`lerp: ~0.08–0.1`) `[estimate]`.

* **Input Lag:** Scrubbed card wipes and text reveals trail wheel input by `~0.15s–0.25s` `[estimate]`.

* **Settle Time:** Momentum decelerates over `0.4s–0.55s` (`cubic-bezier(0.16, 1, 0.3, 1)`) when scroll pauses between chapters (`00:07.800`–`00:08.500`, `00:13.200`–`00:13.800`) `[estimate]`.

## 3. SECTION-BY-SECTION SCROLL ANIMATION (`00:04.800` – `00:14.200`)

### Part A: `HISTORY` Divider Band (`00:04.800` – `00:07.800`)

* **Trigger:** Bottom edge of viewport (`top 100%`) at `00:04.800` `[observed]`.

* **Motion:** Full-width `#000000` band (`height: ~18vh`) translates upward at `1.0x` scroll speed (`y: 100vh -> -18vh`), carrying the centered `HISTORY` label (`opacity: 1` throughout) until it clears beneath the `36px` top nav at `00:07.800` `[observed]`.

### Part B: Pinned 4-Card Stacked Wipe Sequence (`00:06.000` – `00:13.800`)

* **Pinning & Trigger (`00:07.800` – `00:13.400`):** As soon as `HISTORY` exits the top of the viewport (`00:07.800`), the `100vh` full-bleed card stage pins in place (`pin: true`, `scrub: true`) while 4 full-viewport cards stack bottom-to-top `[observed]`.

* **Persistent Stage HUD (`00:08.000` – `00:13.800`):** Bottom-left `[ SKIP ]` (`left: ~32px`, `bottom: ~28px`) and bottom-right counter (`01/04` -> `02/04` -> `03/04` -> `04/04`, `right: ~32px`, `bottom: ~28px`) fade in at `00:08.000` (`opacity: 0 -> 1`, `~0.3s`) and remain fixed until the stage unpins `[observed/estimate]`.

#### Card `01/04` — `MACHINE CITY` (`00:06.000` – `00:09.200`)

* **Card Container:** Rises directly beneath the `HISTORY` band (`00:06.000`–`00:07.800`, `y: 100vh -> 0vh`, `1.0x` scroll speed), then locks stationary (`y: 0vh`) at `00:07.800` while Card 2 wipes over it `[observed]`.

* **Text Flicker Reveal (`00:06.400` – `00:07.300`):**

  * `00:06.400`: Title `MACHINE CITY` appears first (`opacity: 1`) while body paragraph lines remain hidden (`opacity: 0`) `[observed]`.

  * `00:06.700` – `00:07.300`: Individual characters across the 6-line paragraph flicker in asynchronously (`opacity: 0 -> 1` in randomized micro-bursts across `~0.6s`, visible mid-flicker at `00:07.000` where scattered letters are at `opacity: 0` and `1`) `[observed]`.

* **Text Exit (`00:08.600` – `00:09.300`):** Remains centered at `50vh` as Card 2's upward wipe crosses behind it (`00:09.000`), then flickers/fades out (`opacity: 1 -> 0`, `~0.35s`) `[observed/estimate]`.

#### Card `02/04` — `THE ORACLE EMPIRE` (`00:08.600` – `00:11.200`)

* **Card Container Bottom-to-Top Wipe (`00:08.600` – `00:09.600`):** Translates upward from `y: 100vh -> 0vh` (`1.0s` scrubbed wipe; `~45vh` from top at `00:09.000`, `0vh` at `00:09.600`), sliding directly over stationary Card 1 via a hard horizontal edge `[observed]`.

* **Text Flicker Reveal (`00:09.200` – `00:10.000`):**

  * Centered title (`THE ORACLE EMPIRE`) and 5-line paragraph resolve via rapid per-character opacity flicker (`opacity: 0 -> 1`, `~0.6s` total window), locking to full legibility at `00:10.000` `[observed/estimate]`.

* **Text Exit (`00:10.600` – `00:11.200`):** Flickers/fades out (`opacity: 1 -> 0`, `~0.4s`) as Card 3 rises `[observed/estimate]`.

#### Card `03/04` — `THE RONIN ARMY` (`00:10.500` – `00:12.600`)

* **Card Container Bottom-to-Top Wipe (`00:10.500` – `00:11.400`):** Translates upward from `y: 100vh -> 0vh` (`~0.9s` scrubbed wipe; `~35vh` from top at `00:11.000`, `0vh` at `00:11.400`), covering stationary Card 2 `[observed]`.

* **Text Flicker Reveal (`00:10.800` – `00:11.600`):**

  * Captured mid-flicker at `00:11.000`: only `THE` is lit on the title line (`RONIN ARMY` is at `opacity: 0`), while the body paragraph exhibits randomized per-character opacity strobing/ghosting (`opacity: 0` / `0.4` / `1`) before resolving cleanly at `00:11.600` (`~0.6s` total flicker duration) `[observed]`.

* **Text Exit (`00:12.200` – `00:12.600`):** Flickers/fades out (`opacity: 1 -> 0`, `~0.35s`) `[observed/estimate]`.

#### Card `04/04` — `DREAMWALKERS` (`00:12.200` – `00:13.800`)

* **Card Container Bottom-to-Top Wipe (`00:12.200` – `00:12.900`):** Translates upward from `y: 100vh -> 0vh` (`~0.7s` scrubbed wipe), locking to `0vh` at `00:12.900` over stationary Card 3 `[observed]`.

* **Text Flicker Reveal (`00:12.500` – `00:13.100`):**

  * Title `DREAMWALKERS` and 5-line paragraph flicker in per character (`opacity: 0 -> 1`, `~0.55s`), settling to solid `opacity: 1` at `00:13.100` `[observed/estimate]`.

### Part C: Unpin & Transition to `STORY TIMELINE` (`00:13.400` – `00:14.200`)

* **Trigger (`00:13.400`):** After Card `04/04` completes its hold (`00:12.900`–`00:13.400`), the `ScrollTrigger` pin releases (`pin: false`) `[observed]`.

* **Motion (`00:13.400` – `00:14.200`):** Card `04/04` (`DREAMWALKERS`) and the `[ SKIP ]` / `04/04` HUD scroll upward out of the viewport (`y: 0vh -> -100vh`, `1.0x` scroll speed) as the `#000000` `STORY TIMELINE` header band (`1px` top/bottom hairlines, oversized `STORY TIMELINE` display title) enters from `y: 100vh` at `00:13.800` and centers by `00:14.200` `[observed]`.

## 4. PARALLAX & LAYER STACKING

* **Stacked Curtain Cards (`01/04` -> `04/04`, `00:07.800` – `00:13.400`):** Once a card reaches `y: 0vh`, its vertical velocity drops from `1.0x` scroll speed to `0.0x` (`position: absolute; inset: 0`), while the next card (`z-index: n + 1`) wipes upward from `y: 100vh -> 0vh` at `1.0x` scrubbed scroll speed directly over it `[observed]`.

* **Centered Text Layer (`z-index: 10`):** Text containers remain pinned at `top: 50%; transform: translateY(-50%)` (`0.0x` vertical translation) while the background wipe seam passes behind them (`00:09.000`, `00:11.000`) `[observed]`.

## 5. TEXT EFFECTS (FLICKER REVEAL)

* **Type:** Per-character digital/terminal opacity flicker (`SplitText` chars toggling rapidly between `opacity: 0` and `opacity: 1` with random stagger) `[observed]`.

* **Split Unit:** Individual characters (`chars`) across both the uppercase display title (`~32px`) and the centered monospace body paragraph (`~12px`, `max-width: ~520px`) `[observed]`.

* **Sequence & Stagger:**

  1. Title characters initiate `~0.15s–0.25s` ahead of body characters (`00:06.400`, `00:11.000`) `[observed]`.

  2. Body characters strobe/pop on in non-sequential random order (`stagger: { amount: 0.45, from: "random" }`) with `2–3` rapid `0 -> 1 -> 0.3 -> 1` opacity steps (`steps(2)` / stepped ease) over `0.5s–0.6s` total `[observed/estimate]`.

* **Direction:** Non-directional (in-place opacity strobe; no `x`/`y` character displacement) `[observed]`.

## 6. INTERACTIONS

* **`[ SKIP ]` Button (`00:08.000` – `00:13.800`):**

  * **Trigger:** Click on bottom-left `[ SKIP ]` button (`[unclear]` — not clicked during this clip) `[observed/unclear]`.

  * **Expected Behavior:** Scrolls past the pinned 4-card container directly to the `STORY TIMELINE` section (`00:14.000`) `[estimate]`.

* **Hover / Click Events in `00:04.800` – `00:14.200`:** None performed in the recording `[observed]`.

## 7. NAVIGATION BEHAVIOR

* **Position & Appearance (`00:04.800` – `00:14.200`):** Fixed top bar (`height: ~36px`, `top: 0`, `#000000` background) remains completely static at `opacity: 1` throughout the `HISTORY` entry, all 4 card wipes, and the `STORY TIMELINE` entry `[observed]`.

## 8. TRANSITIONS BETWEEN SECTIONS

* **`HISTORY` Band -> Card `01/04` (`00:06.000`):** Card `01/04` enters flush beneath the bottom `1px` hairline of the `HISTORY` band with zero gap `[observed]`.

* **Card `01/04` -> `02/04` -> `03/04` -> `04/04` (`00:08.600` – `00:12.900`):** Full-bleed bottom-to-top curtain wipes (`y: 100% -> 0%`) over stationary underlying cards, paired with in-place per-character text flicker swaps `[observed]`.

* **Card `04/04` -> `STORY TIMELINE` (`00:13.400` – `00:14.200`):** Stage unpins; Card `04/04` scrolls out upward (`1.0x`) directly above the top `1px` hairline of the `#000000` `STORY TIMELINE` divider band `[observed]`.

## 9. PATTERNS

* **Pattern A — Inertial Smooth Scroll (`Lenis`):** Global wheel smoothing (`lerp: ~0.09`, `0.4s–0.55s` settle, `cubic-bezier(0.16, 1, 0.3, 1)`). Active throughout `00:04.800`–`00:14.200` `[estimate]`.

* **Pattern B — Pinned Bottom-to-Top Stacked Card Wipe:** `100vh` stage pins (`pin: true`, `scrub: true`); Cards `2..4` translate `y: 100% -> 0%` sequentially over stationary lower cards (`y: 0%`). Used across **Part B (`00:07.800`–`00:13.400`)** `[observed]`.

* **Pattern C — Terminal Character Flicker Reveal:** `SplitText` characters strobe `opacity: 0 -> 1` in randomized order (`stagger: { amount: 0.45, from: "random" }`, `0.5s–0.6s` total duration, stepped opacity pulses) as each card locks in. Used on all 4 chapter titles and descriptions (`00:06.400`–`00:13.100`) `[observed/estimate]`.

## 10. TIMING SUMMARY TABLE

| Element | Trigger | Property | From -> To | Duration | Easing | Stagger | Confidence | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| `HISTORY` Band | Scroll (`00:04.800`) | `y` | `100vh -> -18vh` (`1.0x` scroll) | `3.0s` (scrubbed) | Linear | None | `[observed]` | 
| Card Stage Pin | `HISTORY` exit (`00:07.800`) | `position` (`pin`) | Fixed `100vh` (`00:07.800–00:13.400`) | `5.6s` (scrubbed) | Linear | None | `[observed]` | 
| `[ SKIP ]` & `01/04` HUD | Pin start (`00:08.000`) | `opacity` | `0 -> 1` | `0.3s` | `cubic-bezier(0.25, 1, 0.5, 1)` | None | `[estimate]` | 
| Card `02/04` Wipe | Scrub (`00:08.600`) | `y` | `100vh -> 0vh` | `1.0s` (scrubbed) | Linear | None | `[observed]` | 
| Card `03/04` Wipe | Scrub (`00:10.500`) | `y` | `100vh -> 0vh` | `0.9s` (scrubbed) | Linear | None | `[observed]` | 
| Card `04/04` Wipe | Scrub (`00:12.200`) | `y` | `100vh -> 0vh` | `0.7s` (scrubbed) | Linear | None | `[observed]` | 
| Chapter Title Chars | Card lock (`~60%` wipe) | `opacity` | `0 -> 1` (flicker pulse) | `0.35s` | `steps(2)` / stepped | `0.03s` random | `[observed/estimate]` | 
| Chapter Body Chars | Title start `+0.15s` | `opacity` | `0 -> 1` (flicker pulse) | `0.55s` | `steps(2)` / stepped | `0.45s` random pool | `[observed/estimate]` | 
| `STORY TIMELINE` Band | Stage unpin (`00:13.400`) | `y` | `100vh -> 0vh` (`1.0x` scroll) | `0.8s` (scrubbed) | Linear | None | `[observed]` | 

## 11. UNCERTAIN ITEMS

1. **Flicker Trigger Mechanism (`00:06.400` – `00:13.100`):** Verify in DevTools whether the per-character flicker is triggered as a one-shot GSAP timeline when each card crosses a scroll progress threshold (`onEnter` / `onUpdate`) or is directly scrubbed (`scrub: true`) by scroll position.

2. **Exact Flicker Keyframe Steps:** At `00:07.000` and `00:11.000`, individual characters are visibly mid-flicker (`opacity: 0` vs `1`); inspect the GSAP tween or CSS keyframes in DevTools to see whether each character pulses twice (`0 -> 1 -> 0 -> 1`) or uses a single random-delayed step (`ease: "steps(1)"`).

3. **Total Pinned Scroll Height:** Check `ScrollTrigger.getAll()` in DevTools to confirm the exact scroll distance allocated to the 4-card pin (`end: "+=300%"` vs `"+=400%"`).