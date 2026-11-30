/**
 * Bad→good code pairs shown beneath each craft demo (see CodeCompare). Each
 * mirrors the real CSS/HTML of the component it sits under, so the teaching
 * snippet can't drift from what the demo actually does. Spread onto CodeCompare
 * with v-bind — the object shape is exactly its props.
 */
export interface CraftCompareSnippet {
  language: 'CSS' | 'HTML'
  mistake: string
  craft: string
}

export const craftSnippets = {
  // Mirrors TextField.scss — the only diff is the pseudo-class and the cue.
  validation: {
    language: 'CSS',
    mistake: `/* :invalid matches immediately — a required field is
   "invalid" while empty, so it flags before any input. */
input:invalid {
  border-color: red;
}`,
    craft: `/* :user-invalid waits for interaction, so pristine
   fields stay neutral. Thicker border = non-colour cue. */
input:user-invalid {
  border-color: var(--color-error);
  border-width: 2px;
}`,
  },

  validationSubmit: {
    language: 'HTML',
    mistake: `<!-- Disabled until every field is valid: the button leaves
     the focus order, and nothing can trigger the browser's
     report of what is wrong. Its CSS-only cousin,
     form:has(:invalid) button { opacity: .5 }, looks dead
     from first paint, because an untouched required field
     already matches :invalid. -->
<button type="submit" disabled>Save</button>`,
    craft: `<!-- Always live. Pressing it makes the browser focus the
     first invalid field and say why, and :user-invalid marks
     every field that needs work from then on. The hint stays
     on screen because the native message appears only on
     submit, one field at a time. -->
<form>
  <label for="name">Display name</label>
  <p id="name-hint">Required. Shown publicly.</p>
  <input id="name" required autocomplete="nickname" aria-describedby="name-hint" />
  <button type="submit">Save</button>
</form>`,
  },

  // Mirrors AppDialog — native <dialog> + showModal().
  dialog: {
    language: 'HTML',
    mistake: `<!-- A div "dialog": now hand-write focus trapping,
     Esc-to-close, an inert background, scroll locking… -->
<div class="modal" role="dialog" aria-modal="true">
  …
</div>`,
    craft: `<!-- dialog.showModal() gives focus trapping, Esc, an
     inert background and top-layer stacking, all free. -->
<dialog class="modal">
  …
</dialog>`,
  },

  // Mirrors MotionDemo — one variable stills every animation at once.
  motion: {
    language: 'CSS',
    mistake: `/* Spins for everyone, including someone who asked
   their OS for reduced motion. */
.spinner {
  animation: spin 1s linear infinite;
}`,
    craft: `/* Scale the duration by one variable that flips to 1
   under prefers-reduced-motion (set once, globally),
   so nothing here has to opt in. */
.spinner {
  animation: spin calc(1s * (1 - var(--rm))) linear infinite;
}`,
  },

  moreContrast: {
    language: 'CSS',
    mistake: `/* Answered per component, with a hard-coded colour.
   Black is the strongest edge in a light scheme and no
   edge at all in a dark one, and the next component
   has to remember the query too. */
@media (prefers-contrast: more) {
  .card {
    border-color: #000;
    box-shadow: none;
  }

  .card-meta {
    color: #000;
  }
}`,
    craft: `/* Answered once, at the tokens, so every component
   follows. CanvasText is the system text colour: right
   in light and in dark. Forced colours need no palette
   from you, the system brings its own. There, only
   restore an edge that a background used to carry. */
@media (prefers-contrast: more) {
  :root {
    --color-border: CanvasText;
    --color-text-subtle: var(--color-text);
    --shadow-md: none;
    --focus-ring-width: 4px;
  }
}

@media (forced-colors: active) {
  .button {
    border: 1px solid ButtonText;
  }
}`,
  },

  glass: {
    language: 'CSS',
    mistake: `/* 40% tint: the text sits on whatever scrolls beneath.
   Over black, this site's body text drops to 3.29:1 and
   its subtle text to 1.30:1. Blur cannot lift a large
   dark area, and only Chromium reads the query below. */
.bar {
  background-color: rgb(255 255 255 / 40%);
  backdrop-filter: blur(12px);
}

@media (prefers-reduced-transparency: reduce) {
  .bar {
    background-color: white;
  }
}`,
    craft: `/* The alpha is the contrast budget. At 90% both text
   colours clear 4.5:1 over the opposite extreme: black
   under the light tint, white under the dark one. Blur
   is decoration on top. The query is a courtesy: it
   removes the translucency, it is not what makes the
   text readable. */
.bar {
  background-color: light-dark(
    rgb(255 255 255 / 90%),
    rgb(20 20 22 / 90%)
  );
  backdrop-filter: blur(8px);
}

@media (prefers-reduced-transparency: reduce) {
  .bar {
    background-color: Canvas;
    backdrop-filter: none;
  }
}`,
  },

  // Mirrors TargetsDemo — .targets-fc-fill vs .targets-fc-border.
  targets: {
    language: 'CSS',
    mistake: `/* Background alone marks this button. In forced-colors
   mode the fill is replaced and its edges vanish. */
.button {
  border: none;
  background-color: var(--color-primary);
}`,
    craft: `/* A border does load-bearing work, so the button keeps
   a visible edge when the background is stripped. */
.button {
  border: 2px solid var(--color-primary-hover);
  background-color: var(--color-primary);
}`,
  },

  // Mirrors DefensiveCssDemo — the two guards that contain runaway content.
  defensive: {
    language: 'CSS',
    mistake: `/* A grid item's automatic minimum is its min-content
   size, so one unbreakable URL forces the column past
   the viewport — a 1.4.10 Reflow failure. */
.card-body {
  display: grid;
}`,
    craft: `/* Two guards: let the column shrink below its content,
   and give the unbreakable line a local scroll. */
.card-body {
  display: grid;
  min-inline-size: 0;
}
.url {
  overflow-x: auto;
}`,
  },

  containedRing: {
    language: 'CSS',
    mistake: `/* Paint containment clips at the padding edge, and a
   focus ring is paint. The button touches the edge, so
   its ring is cut there. content-visibility: auto and
   overflow: clip do the same. */
.card {
  contain: paint;
  padding: 0;
}`,
    craft: `/* Leave room for the ring: its width plus its offset.
   Written with the two custom properties the ring itself
   uses, so the guard follows any theme that changes them. */
.card {
  contain: paint;
  padding: calc(
    var(--focus-ring-width) + var(--focus-ring-offset)
  );
}`,
  },

  // Mirrors ContentStressDemo — logical properties that follow dir/lang.
  contentStress: {
    language: 'CSS',
    mistake: `/* Physical edges don't follow writing direction — in
   an RTL layout the accent lands on the wrong side. */
.card {
  border-left: 4px solid var(--color-primary);
  padding-left: 1rem;
}`,
    craft: `/* Logical properties flow with dir/lang, so one rule
   mirrors correctly for LTR and RTL alike. */
.card {
  border-inline-start: 4px solid var(--color-primary);
  padding-inline-start: 1rem;
}`,
  },

  // Mirrors TruncationDemo — the clamp that is also the disclosure.
  truncation: {
    language: 'CSS',
    mistake: `/* Three lines survive; the rest of the content is gone
   for sighted users, with nothing to open. (A screen
   reader still gets all of it — the two audiences now
   read different documents.) */
.teaser {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}`,
    craft: `/* Clamp the closed state of a real <details>: the preview
   is the collapsed disclosure itself — expanded state
   announced natively, nothing duplicated. */
details:not([open])::details-content {
  content-visibility: visible;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}`,
  },

  // Mirrors ScrollbarDemo: reserve the gutter, tint the thumb, never thin it.
  scrollbar: {
    language: 'CSS',
    mistake: `/* Thinned to 4px and tinted #ddd: non-standard syntax
   (Firefox never read it, Chromium ignores it once the
   standard properties are set), a thumb at 1.3:1 against
   white, and a target the author shrank below 24px. */
.panel::-webkit-scrollbar { width: 4px; }
.panel::-webkit-scrollbar-thumb { background: #ddd; }`,
    craft: `/* Reserve the lane so content doesn't reflow when a classic
   scrollbar appears. Tint the thumb from a system colour at
   half strength (3:1, and it follows light and dark), and
   switch it to the link colour while keyboard focus is inside,
   so the thumb says which region the arrow keys move. Width
   stays auto: people grab thumbs. (The region itself gets
   tabindex="0" for the keyboard, plus a role and a label.) */
.panel {
  overflow-y: auto;
  scrollbar-gutter: stable;
  scrollbar-color: color-mix(in oklab, CanvasText 50%, transparent) transparent;
}

.panel:focus-within {
  scrollbar-color: LinkText transparent;
}`,
  },

  // The display:contents trap — layout wins, list semantics lose.
  displayContents: {
    language: 'CSS',
    mistake: `/* Flattening a list into the parent grid. For years this
   stripped list semantics from assistive tech (Safari
   still relapses) — the layout wins, the <ul> vanishes. */
ul.cards {
  display: contents;
}`,
    craft: `/* Subgrid aligns the items to the page grid while the
   list keeps its box and its semantics. If you must use
   display:contents, re-test with a screen reader. */
ul.cards {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
}`,
  },

  // Mirrors HidingMatrixDemo — hide for the right audience.
  hiding: {
    language: 'CSS',
    mistake: `/* "Hidden" by eye only: invisible, but still announced
   by screen readers and still a tab stop — keyboard
   users land on nothing. */
.menu {
  opacity: 0;
}`,
    craft: `/* Pick the technique by audience, not by looks:
   gone for everyone      → display: none
   screen readers only    → .visually-hidden
   visible but inactive   → the inert attribute */
.menu[data-closed] {
  display: none;
}`,
  },

  // Mirrors TextSpacingDemo — boxes that survive the 1.4.12 overrides.
  textSpacing: {
    language: 'CSS',
    mistake: `/* A pixel-perfect text box. The moment a reader raises
   line height or letter spacing (WCAG 1.4.12 says they
   may), the last sentences are clipped away. */
.card {
  height: 176px;
  overflow: hidden;
}`,
    craft: `/* Set a floor, never a ceiling — the box grows with the
   reader's spacing instead of eating their text. */
.card {
  min-block-size: 176px;
}`,
  },

  // Mirrors LoadingStateDemo — aria-busy + one hidden line.
  loading: {
    language: 'HTML',
    mistake: `<!-- Skeleton divs only: a screen reader finds an empty
     region with no hint that anything is loading. -->
<div class="card">
  <div class="skeleton-row"></div>
  <div class="skeleton-row"></div>
</div>`,
    craft: `<!-- aria-busy flags the loading state (cleared when the
     content lands); the skeleton is aria-hidden, so this
     hidden line is what a screen reader actually reads. -->
<div class="card" aria-busy="true">
  <span class="visually-hidden">Loading recent activity…</span>
  <div class="skeleton-row" aria-hidden="true"></div>
</div>`,
  },

  loadingMotion: {
    language: 'CSS',
    mistake: `/* Freezing the shimmer under reduced motion freezes
   the only visible sign that anything is loading. */
.skeleton {
  animation: shimmer 1.4s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
  }
}`,
    craft: `/* While the region is busy, swap the shimmer for a
   slow fade: opacity is not motion animation in WCAG's
   terms, and the fade ends when aria-busy does. A
   reduced-motion() mixin that wraps this media query
   works the same way. */
.skeleton {
  animation: shimmer 1.4s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  [aria-busy='true'] .skeleton {
    animation: breathe 2s ease-in-out infinite alternate;
  }
}

@keyframes breathe {
  to { opacity: 0.4; }
}

/* A global net that freezes every animation with
   !important would beat the fade, so it lets busy
   regions through. */
@media (prefers-reduced-motion: reduce) {
  :not([aria-busy='true'], [aria-busy='true'] *),
  :not([aria-busy='true'], [aria-busy='true'] *)::before,
  :not([aria-busy='true'], [aria-busy='true'] *)::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}`,
  },
} satisfies Record<string, CraftCompareSnippet>
