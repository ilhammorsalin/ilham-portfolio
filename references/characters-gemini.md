# MOTION & LAYOUT SPECIFICATION — HUXLEY `CHARACTERS` Section

**Target Stack:** GSAP, Tailwind CSS / CSS Grid, Vanilla JS or React  
**Source Material:** `Screencast From 2026-11-30 10-58-21.mp4` (`00:00.000` – `00:22.000`)

---

## 1. SECTION LAYOUT ARCHITECTURE (`00:00.000` – `00:22.000`)

The `CHARACTERS` section (`100vw`, `~100vh` total height) uses a two-tier grid separated by `1px` hairline borders (`rgba(255, 255, 255, 0.15)`) on a solid `#000000` background `[observed]`:

* **Top Header Band (`00:18.750` – `00:21.500`):** Full-width centered title (`CHARACTERS`, `height: ~100px`), bounded top and bottom by `1px` horizontal rules `[observed]`.
* **Main Interactive Stage (`height: ~74vh`):** Split into two `50vw` columns divided by a `1px` vertical center rule `[observed]`:
  * **Left Column (`50vw`):** Full-bleed portrait viewport (`overflow: hidden`, `position: relative`) with a centered bottom pagination indicator (`4` horizontal bars; active bar wider at `~28px`, inactive at `~12px`, `gap: 4px`, `bottom: 16px`, `z-index: 20`) `[observed]`.
  * **Right Column (`50vw`):** Asymmetric editorial stack (`padding: ~48px 56px`, `display: flex`, `flex-direction: column`, `justify-content: space-between`) `[observed]`:
    * **Top Zone:** Oversized uppercase character title (`TERADA`, `SCRAPE`, `NECRO TROOPERS`, `COMBAT DROIDS`, `THE ORACLE`, `PHANTOMS`, `KAI`, `TITANS`, `MAX`), wrapping onto 2 lines when multi-word `[observed]`.
    * **Middle Zone:** Multi-line uppercase monospace bio paragraph (`max-width: ~46ch`, `line-height: 1.45`) `[observed]`.
    * **Bottom Metadata Row:** Two side-by-side columns (`CLASS` on left, `APPEARS IN` on right) anchored near the bottom baseline (`bottom: ~48px`) `[observed]`.
* **Bottom Thumbnail Dock (`height: ~130px`, `00:01.750` – `00:18.250`):** Full-width horizontal strip (`15` visible cards at a time, `gap: ~12px`, `padding: 12px 16px`, `overflow: hidden`) bounded top and bottom by `1px` horizontal rules. Each card contains a `~72px × 72px` square thumbnail above a truncated uppercase label (`TERADA`, `SCRAPE`, `NECRO...`, `COMBAT...`), with the active card enclosed in a `1px`–`2px` solid white (`#FFFFFF`) bounding box `[observed]`.

---

## 2. CARD & CONTENT CHANGING CHOREOGRAPHY

### A. Intra-Character Portrait Carousel (Vertical Wipe/Slide)
Observed on `TERADA` (`00:00.000` – `00:00.750`) and `KAI` (`00:08.500` – `00:12.000`) when cycling through a single character's 4 sub-images:

* **Trigger:** Click on left/right side of portrait or auto-advance (`00:00.000`, `00:08.500`, `00:09.750`, `00:10.750`, `00:11.500`) `[observed]`.
* **Motion:** The incoming sub-image pushes vertically from bottom to top (`y: 100% -> 0%`, visible mid-seam at `00:00.250`, `00:09.000`, `00:10.750`, `00:11.500`) over the outgoing sub-image, which stays stationary (`y: 0%`) or shifts slightly (`y: 0% -> -15%`) underneath (`overflow: hidden`) `[observed/estimate]`.
* **Duration & Easing:** `~0.50s` (`00:00.000` -> `00:00.500`, `00:08.750` -> `00:09.250`, `00:11.250` -> `00:11.750`), `expo-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) `[observed/estimate]`.
* **Pagination Indicator:** Active pill expands (`width: 12px -> 28px`, `opacity: 0.4 -> 1`) while previous pill contracts (`0.30s`, `ease-out`, `cubic-bezier(0.25, 1, 0.5, 1)`) `[observed/estimate]`.

### B. Character Switch (Thumbnail Click Sequence)
Observed at `00:03.250` (`TERADA -> SCRAPE`), `00:04.000` (`SCRAPE -> NECRO TROOPERS`), `00:05.000` (`NECRO TROOPERS -> COMBAT DROIDS`), `00:05.500` (`COMBAT DROIDS -> THE ORACLE`), `00:06.250` (`THE ORACLE -> PHANTOMS`), `00:07.000` (`PHANTOMS -> KAI`), `00:12.500` (`KAI -> TITANS`), `00:13.500` (`TITANS -> NECRO TROOPERS`), `00:14.250` (`NECRO TROOPERS -> COMBAT DROIDS`), `00:15.000` (`COMBAT DROIDS -> THE ORACLE`), and `00:16.000` (`THE ORACLE -> MAX`):

1. **Thumbnail Track Re-Indexing (`0.40s` – `0.45s`, `cubic-bezier(0.16, 1, 0.3, 1)`):**
   * Clicking any thumbnail shifts the entire horizontal thumbnail strip leftward so the selected card snaps into the **far-left slot (Slot 0)** (`x` translation equal to `-(slotIndex * cardStride)`) `[observed]`.
   * The active `1px`–`2px` `#FFFFFF` border box highlights the card as it lands in Slot 0 (`0.20s`, `ease-out`) `[observed/estimate]`.
2. **Portrait Horizontal Wipe (`0.45s` – `0.50s`, `cubic-bezier(0.16, 1, 0.3, 1)`):**
   * The new character's primary portrait enters from the **left edge** (`x: -100% -> 0%`, visible mid-wipe at `00:03.500`, `00:04.250`, `00:05.000`, `00:05.750`, `00:07.000`, `00:12.500`, `00:13.750`, `00:14.500`, `00:16.250`) while the outgoing portrait stays pinned underneath (`x: 0%`) or shifts slightly right (`x: 0% -> 15%`) inside the `overflow: hidden` left column `[observed/estimate]`.
3. **Right-Column Text Staggered Reveal (`0.35s` – `0.50s`):**
   * **Bio Paragraph & Metadata (`CLASS` / `APPEARS IN`):** Updates immediately on trigger (`t + 0.00s`–`0.05s`) with a rapid opacity resolve (`opacity: 0 -> 1`, `~0.25s`, visible already populated at `00:03.250`, `00:04.000`, `00:05.000`, `00:05.500`, `00:06.250`, `00:12.500`, `00:13.500`, `00:14.250`, `00:15.000`, `00:16.000` before the headline finishes) `[observed]`.
   * **Character Headline (`H2`):** Trails the bio swap by `~0.15s–0.20s` and resolves with a per-word / character-decode stagger (`opacity: 0 -> 1`, `~0.35s`, `cubic-bezier(0.16, 1, 0.3, 1)`):
     * At `00:05.000`, `DROIDS` appears before `COMBAT` (`00:05.250` -> `COMBAT DROIDS`) `[observed]`.
     * At `00:05.750`, `ORACLE` appears at full opacity while `THE` is at `opacity: ~0.35` (`00:06.000` -> `THE ORACLE`) `[observed]`.
     * At `00:07.000` (`KAI`), `00:12.500` (`TITANS`), `00:15.000` (`THE ORACLE`), and `00:16.000` (`MAX`), the headline starts at `opacity: ~0.15–0.25` while the bio is already crisp, reaching `opacity: 1` `0.25s` later (`00:07.250`, `00:12.750`, `00:15.250`, `00:16.250`) `[observed]`.

---

## 3. TIMING SUMMARY TABLE

| Element | Trigger | Property | From -> To | Duration | Easing | Stagger | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Sub-Portrait Image | Portrait Click | `y` (Bottom-to-Top Wipe) | `100% -> 0%` | `0.50s` | `cubic-bezier(0.16, 1, 0.3, 1)` | None | `[observed]` |
| Sub-Portrait Pill | Portrait Click | `width`, `opacity` | `12px -> 28px`, `0.4 -> 1` | `0.30s` | `cubic-bezier(0.25, 1, 0.5, 1)` | None | `[estimate]` |
| Thumbnail Strip | Thumbnail Click | `x` (Track Shift to Slot 0) | `0px -> -(index * stride)` | `0.45s` | `cubic-bezier(0.16, 1, 0.3, 1)` | None | `[observed]` |
| Active Card Border | Thumbnail Click | `borderColor` / `opacity` | `transparent -> #FFFFFF` | `0.20s` | `cubic-bezier(0.25, 1, 0.5, 1)` | None | `[estimate]` |
| Character Portrait | Thumbnail Click | `x` (Left-to-Right Wipe) | `-100% -> 0%` | `0.45s` | `cubic-bezier(0.16, 1, 0.3, 1)` | None | `[observed]` |
| Bio & Metadata | Thumbnail Click | `opacity` | `0 -> 1` | `0.25s` | `cubic-bezier(0.25, 1, 0.5, 1)` | `0.00s` (leads) | `[observed]` |
| Character Headline | Thumbnail Click | `opacity` (Word/Glyph) | `0 -> 1` | `0.35s` | `cubic-bezier(0.16, 1, 0.3, 1)` | `+0.15s` after bio | `[observed]` |

---

## 4. GSAP + HTML/CSS REBUILD BLUEPRINT

```html
<section class="characters-section bg-black text-white w-screen min-h-screen flex flex-col">
  <!-- Top Header Band -->
  <header class="h-[100px] border-y border-white/15 flex items-center justify-center">
    <h1 class="text-2xl tracking-[0.2em] uppercase">CHARACTERS</h1>
  </header>

  <!-- Main 50/50 Split Stage -->
  <div class="grid grid-cols-1 md:grid-cols-2 flex-1 min-h-[74vh]">
    <!-- Left Column: Portrait Viewport -->
    <div class="relative overflow-hidden border-r border-white/15">
      <img ref="outgoingPortrait" class="absolute inset-0 w-full h-full object-cover z-0" />
      <img ref="incomingPortrait" class="absolute inset-0 w-full h-full object-cover z-10" />

      <!-- 4-Segment Sub-Portrait Pagination -->
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1">
        <span class="h-[3px] w-7 bg-white transition-all duration-300"></span>
        <span class="h-[3px] w-3 bg-white/40 transition-all duration-300"></span>
        <span class="h-[3px] w-3 bg-white/40 transition-all duration-300"></span>
        <span class="h-[3px] w-3 bg-white/40 transition-all duration-300"></span>
      </div>
    </div>

    <!-- Right Column: Editorial Stack -->
    <div class="p-12 lg:p-14 flex flex-col justify-between">
      <h2 ref="headline" class="text-5xl lg:text-6xl uppercase tracking-wider leading-tight">
        TERADA
      </h2>

      <p ref="bio" class="font-mono text-xs uppercase leading-relaxed max-w-[46ch] text-white/85">
        AN ANCIENT AND MYSTERIOUS WARRIOR OF THE CERULEAN TRIBE...
      </p>

      <div ref="meta" class="grid grid-cols-2 gap-8 font-mono text-xs uppercase">
        <div>
          <span class="block text-white/50 mb-1">CLASS</span>
          <span>MUTANT</span>
        </div>
        <div>
          <span class="block text-white/50 mb-1">APPEARS IN</span>
          <span>HUXLEY</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Bottom Thumbnail Dock -->
  <div class="h-[130px] border-y border-white/15 overflow-hidden px-4 py-3 flex items-center">
    <div ref="thumbTrack" class="flex gap-3 will-change-transform">
      <!-- Render looped list of character cards; active item gets `border border-white` -->
    </div>
  </div>
</section>
```

```js
import gsap from "gsap";

// 1. Switch Character (Thumbnail Click)
export function selectCharacter({
  nextIndex,
  cardStride,
  thumbTrackEl,
  incomingPortraitEl,
  bioEl,
  metaEl,
  headlineWordEls,
  onComplete,
}) {
  const tl = gsap.timeline({
    defaults: { ease: "expo.out" },
    onComplete,
  });

  // Shift thumbnail carousel so clicked item snaps to Slot 0 (far-left)
  tl.to(
    thumbTrackEl,
    {
      x: -nextIndex * cardStride,
      duration: 0.45,
    },
    0
  );

  // Left-to-right horizontal wipe of new character portrait
  tl.fromTo(
    incomingPortraitEl,
    { xPercent: -100 },
    { xPercent: 0, duration: 0.45 },
    0
  );

  // Bio and metadata resolve immediately
  tl.fromTo(
    [bioEl, metaEl],
    { opacity: 0 },
    { opacity: 1, duration: 0.25, ease: "power2.out" },
    0.05
  );

  // Headline words trail bio by ~0.15s
  tl.fromTo(
    headlineWordEls,
    { opacity: 0 },
    { opacity: 1, duration: 0.35, stagger: 0.08 },
    0.15
  );

  return tl;
}

// 2. Cycle Sub-Portrait (Vertical Bottom-to-Top Wipe)
export function cycleSubPortrait({ incomingSubEl, onComplete }) {
  return gsap.fromTo(
    incomingSubEl,
    { yPercent: 100 },
    {
      yPercent: 0,
      duration: 0.5,
      ease: "expo.out",
      onComplete,
    }
  );
}
```