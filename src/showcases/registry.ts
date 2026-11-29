/**
 * Showcase registry — single source of truth for the CSS showcases section;
 * ShowcasePage renders this list grouped by Baseline tier.
 *
 * To add one: build a small demo under ./demos/ (one feature, new syntax behind
 * @supports with a fallback) plus a portable *.snippet.* excerpt, add an entry
 * here, and map its id in scripts/gen-baseline.mjs.
 *
 * tier is DERIVED from Baseline data at build time (gen-baseline.mjs →
 * baseline-data.json), never hand-maintained: 'widely-available' (Baseline
 * high) may be used in the foundation itself; 'newly-available' (Baseline low)
 * is interoperable but recent; 'limited-availability' is demo-only, always
 * behind @supports. File order only sets the order within each group.
 * supports = a CSS.supports() condition so ShowcaseFrame can tell visitors
 * whether they see the feature or the fallback ('' when none applies). For
 * JS APIs that CSS.supports() can't express, use `detect` instead.
 *
 * Sources: https://wpt.fyi/interop-2026, https://web-platform-dx.github.io/web-features-explorer/
 */

import baselineData from './baseline-data.json'
import ContainerCardDemo from './demos/ContainerCardDemo/ContainerCardDemo.vue'
import AnchorPopoverDemo from './demos/AnchorPopoverDemo/AnchorPopoverDemo.vue'
import HasSelectorDemo from './demos/HasSelectorDemo/HasSelectorDemo.vue'
import QuantityQueriesDemo from './demos/QuantityQueriesDemo/QuantityQueriesDemo.vue'
import SubgridDemo from './demos/SubgridDemo/SubgridDemo.vue'
import ContrastColorDemo from './demos/ContrastColorDemo/ContrastColorDemo.vue'
import ScrollProgressDemo from './demos/ScrollProgressDemo/ScrollProgressDemo.vue'
import TextWrapDemo from './demos/TextWrapDemo/TextWrapDemo.vue'
import ThemeShowcaseDemo from './demos/ThemeShowcaseDemo/ThemeShowcaseDemo.vue'
import ThemePickerDemo from './demos/ThemePickerDemo/ThemePickerDemo.vue'
import SlidingIndicatorDemo from './demos/SlidingIndicatorDemo/SlidingIndicatorDemo.vue'
import StyleQueryCuesDemo from './demos/StyleQueryCuesDemo/StyleQueryCuesDemo.vue'
import ShapeDemo from './demos/ShapeDemo/ShapeDemo.vue'
import RoundedClipDemo from './demos/RoundedClipDemo/RoundedClipDemo.vue'
import ContentVisibilityDemo from './demos/ContentVisibilityDemo/ContentVisibilityDemo.vue'
import StartingStyleDemo from './demos/StartingStyleDemo/StartingStyleDemo.vue'
import AttrDemo from './demos/AttrDemo/AttrDemo.vue'
import ScrollSnapDemo from './demos/ScrollSnapDemo/ScrollSnapDemo.vue'
import FieldSizingDemo from './demos/FieldSizingDemo/FieldSizingDemo.vue'
import CustomSelectDemo from './demos/CustomSelectDemo/CustomSelectDemo.vue'
import AnchorTooltipDemo from './demos/AnchorTooltipDemo/AnchorTooltipDemo.vue'
import ZoomCompareDemo from './demos/ZoomCompareDemo/ZoomCompareDemo.vue'
import PopoverMenuDemo from './demos/PopoverMenuDemo/PopoverMenuDemo.vue'
import ScrollStateDemo from './demos/ScrollStateDemo/ScrollStateDemo.vue'
import HighlightApiDemo from './demos/HighlightApiDemo/HighlightApiDemo.vue'
import DialogPolishDemo from './demos/DialogPolishDemo/DialogPolishDemo.vue'
import InterestInvokerDemo from './demos/InterestInvokerDemo/InterestInvokerDemo.vue'
import ViewTransitionDemo from './demos/ViewTransitionDemo/ViewTransitionDemo.vue'
import type { Component } from 'vue'

// Portable "Show the code" excerpts, imported raw from each demo's sibling files.
import containerSnippetHtml from './demos/ContainerCardDemo/ContainerCardDemo.snippet.html?raw'
import containerSnippetCss from './demos/ContainerCardDemo/ContainerCardDemo.snippet.css?raw'
import hasSnippetHtml from './demos/HasSelectorDemo/HasSelectorDemo.snippet.html?raw'
import hasSnippetCss from './demos/HasSelectorDemo/HasSelectorDemo.snippet.css?raw'
import CssCarouselDemo from './demos/CssCarouselDemo/CssCarouselDemo.vue'
import cssCarouselSnippetCss from './demos/CssCarouselDemo/CssCarouselDemo.snippet.css?raw'
import CqUnitsDemo from './demos/CqUnitsDemo/CqUnitsDemo.vue'
import cqUnitsSnippetCss from './demos/CqUnitsDemo/CqUnitsDemo.snippet.css?raw'
import UserValidDemo from './demos/UserValidDemo/UserValidDemo.vue'
import userValidSnippetCss from './demos/UserValidDemo/UserValidDemo.snippet.css?raw'
import quantitySnippetHtml from './demos/QuantityQueriesDemo/QuantityQueriesDemo.snippet.html?raw'
import quantitySnippetCss from './demos/QuantityQueriesDemo/QuantityQueriesDemo.snippet.css?raw'
import subgridSnippetCss from './demos/SubgridDemo/SubgridDemo.snippet.css?raw'
import slidingSnippetHtml from './demos/SlidingIndicatorDemo/SlidingIndicatorDemo.snippet.html?raw'
import slidingSnippetCss from './demos/SlidingIndicatorDemo/SlidingIndicatorDemo.snippet.css?raw'
import textWrapSnippetCss from './demos/TextWrapDemo/TextWrapDemo.snippet.css?raw'
import scrollSnapSnippetHtml from './demos/ScrollSnapDemo/ScrollSnapDemo.snippet.html?raw'
import scrollSnapSnippetCss from './demos/ScrollSnapDemo/ScrollSnapDemo.snippet.css?raw'
import popoverSnippetHtml from './demos/PopoverMenuDemo/PopoverMenuDemo.snippet.html?raw'
import anchorPopoverSnippetHtml from './demos/AnchorPopoverDemo/AnchorPopoverDemo.snippet.html?raw'
import anchorPopoverSnippetCss from './demos/AnchorPopoverDemo/AnchorPopoverDemo.snippet.css?raw'
import anchorTooltipSnippetHtml from './demos/AnchorTooltipDemo/AnchorTooltipDemo.snippet.html?raw'
import anchorTooltipSnippetCss from './demos/AnchorTooltipDemo/AnchorTooltipDemo.snippet.css?raw'
import contrastColorSnippetCss from './demos/ContrastColorDemo/ContrastColorDemo.snippet.css?raw'
import themingSnippetCss from './demos/ThemeShowcaseDemo/ThemeShowcaseDemo.snippet.css?raw'
import themePickerSnippetCss from './demos/ThemePickerDemo/ThemePickerDemo.snippet.css?raw'
import scrollProgressSnippetCss from './demos/ScrollProgressDemo/ScrollProgressDemo.snippet.css?raw'
import styleQuerySnippetCss from './demos/StyleQueryCuesDemo/StyleQueryCuesDemo.snippet.css?raw'
import shapeSnippetCss from './demos/ShapeDemo/ShapeDemo.snippet.css?raw'
import roundedClipSnippetHtml from './demos/RoundedClipDemo/RoundedClipDemo.snippet.html?raw'
import roundedClipSnippetCss from './demos/RoundedClipDemo/RoundedClipDemo.snippet.css?raw'
import contentVisibilitySnippetHtml from './demos/ContentVisibilityDemo/ContentVisibilityDemo.snippet.html?raw'
import contentVisibilitySnippetCss from './demos/ContentVisibilityDemo/ContentVisibilityDemo.snippet.css?raw'
import startingStyleSnippetCss from './demos/StartingStyleDemo/StartingStyleDemo.snippet.css?raw'
import attrSnippetHtml from './demos/AttrDemo/AttrDemo.snippet.html?raw'
import attrSnippetCss from './demos/AttrDemo/AttrDemo.snippet.css?raw'
import fieldSizingSnippetHtml from './demos/FieldSizingDemo/FieldSizingDemo.snippet.html?raw'
import fieldSizingSnippetCss from './demos/FieldSizingDemo/FieldSizingDemo.snippet.css?raw'
import zoomSnippetCss from './demos/ZoomCompareDemo/ZoomCompareDemo.snippet.css?raw'
import customSelectSnippetHtml from './demos/CustomSelectDemo/CustomSelectDemo.snippet.html?raw'
import customSelectSnippetCss from './demos/CustomSelectDemo/CustomSelectDemo.snippet.css?raw'
import scrollStateSnippetCss from './demos/ScrollStateDemo/ScrollStateDemo.snippet.css?raw'
import highlightSnippetCss from './demos/HighlightApiDemo/HighlightApiDemo.snippet.css?raw'
import highlightSnippetJs from './demos/HighlightApiDemo/HighlightApiDemo.snippet.js?raw'
import dialogPolishSnippetHtml from './demos/DialogPolishDemo/DialogPolishDemo.snippet.html?raw'
import dialogPolishSnippetCss from './demos/DialogPolishDemo/DialogPolishDemo.snippet.css?raw'
import interestSnippetHtml from './demos/InterestInvokerDemo/InterestInvokerDemo.snippet.html?raw'
import interestSnippetCss from './demos/InterestInvokerDemo/InterestInvokerDemo.snippet.css?raw'
import viewTransitionSnippetCss from './demos/ViewTransitionDemo/ViewTransitionDemo.snippet.css?raw'
import viewTransitionSnippetJs from './demos/ViewTransitionDemo/ViewTransitionDemo.snippet.js?raw'
import ReadingFlowDemo from './demos/ReadingFlowDemo/ReadingFlowDemo.vue'
import readingFlowSnippetHtml from './demos/ReadingFlowDemo/ReadingFlowDemo.snippet.html?raw'
import readingFlowSnippetCss from './demos/ReadingFlowDemo/ReadingFlowDemo.snippet.css?raw'
import DetailsContentDemo from './demos/DetailsContentDemo/DetailsContentDemo.vue'
import detailsContentSnippetHtml from './demos/DetailsContentDemo/DetailsContentDemo.snippet.html?raw'
import detailsContentSnippetCss from './demos/DetailsContentDemo/DetailsContentDemo.snippet.css?raw'
import InvokerCommandsDemo from './demos/InvokerCommandsDemo/InvokerCommandsDemo.vue'
import invokerCommandsSnippetHtml from './demos/InvokerCommandsDemo/InvokerCommandsDemo.snippet.html?raw'
import SpellingErrorDemo from './demos/SpellingErrorDemo/SpellingErrorDemo.vue'
import spellingErrorSnippetCss from './demos/SpellingErrorDemo/SpellingErrorDemo.snippet.css?raw'
import CornerShapeDemo from './demos/CornerShapeDemo/CornerShapeDemo.vue'
import cornerShapeSnippetCss from './demos/CornerShapeDemo/CornerShapeDemo.snippet.css?raw'

/** Per-showcase Baseline status, generated into baseline-data.json by
    scripts/gen-baseline.mjs from the web-features package (build-time — the
    full dataset must never reach the client bundle). */
export interface BaselineInfo {
  feature: string
  name: string
  baseline: 'high' | 'low' | false
  lowDate: string | null
  highDate: string | null
  support: Record<string, string | null>
}

export type BaselineTier = 'widely-available' | 'newly-available' | 'limited-availability'

export interface Showcase {
  id: string
  title: string
  tier: BaselineTier
  supports: string
  /** JS feature test for APIs CSS.supports() can't express (View Transitions,
      Custom Highlight API). Takes precedence over `supports`. */
  detect?: () => boolean
  summary: string
  /** One sentence naming who the feature helps and how — rendered as the
      card's distinct accessibility-payoff line. */
  payoff: string
  /** Topic tags for the catalog filter — values must exist in the
      $showcase-tags list in ShowcasePage's styles. */
  tags: string[]
  links?: { label: string; href: string }[]
  component: Component
  props?: Record<string, unknown>
  /** Portable excerpts for the "Show the code" panel — free of this repo's
      tokens/mixins/@layer plumbing, so they stay copy-paste ready. */
  snippetHtml?: string
  snippetCss?: string
  /** Only for genuine JS-API features (Custom Highlight API, View Transitions). */
  snippetJs?: string
  /** Link to this demo's full source folder on GitHub. The "Show the code"
      panel is a portable excerpt; this points to the real, complete component. */
  sourceHref?: string
}

const entries: Omit<Showcase, 'tier'>[] = [
  /* Stable — interoperable everywhere, fair game for the foundation. */
  {
    id: 'container-queries',
    title: 'Container queries',
    supports: 'container-type: inline-size',
    summary:
      'Components respond to the space they actually get instead of the ' +
      'viewport. Together with auto-fit/minmax grids, this replaces most ' +
      'media queries — use the slider to resize the container, not the ' +
      'window.',
    links: [
      {
        label: 'MDN: container queries',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
      },
    ],
    payoff:
      'Layouts that adapt to their space survive 400% zoom and squeezed sidebars alike — low-vision users get reflow (1.4.10) for free.',
    tags: ['layout'],
    component: ContainerCardDemo,
    snippetHtml: containerSnippetHtml,
    snippetCss: containerSnippetCss,
  },
  {
    id: 'cq-units',
    title: 'Container query units',
    supports: 'width: 1cqi',
    summary:
      'The other half of container queries: cqi units inside clamp() scale ' +
      'type and spacing in proportion to the component’s own space, with no ' +
      'breakpoints and no broken in-between states. Type needs a rem term in ' +
      'the middle value: with cqi alone, zoom and the reader’s font size may ' +
      'not make the text any bigger.',
    links: [
      {
        label: 'MDN: container query length units',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries#container_query_length_units',
      },
    ],
    payoff:
      'Spacing in cqi gives text more room in a narrow container, even at 400% zoom; for type, a rem term in the middle and a maximum within 1.5 times the minimum let zoom double the text in every engine.',
    tags: ['layout', 'typography'],
    component: CqUnitsDemo,
    snippetCss: cqUnitsSnippetCss,
  },
  {
    id: 'has-selector',
    title: ':has() relational selector',
    supports: 'selector(:has(a))',
    summary:
      'Style an element from its descendants’ state — something no ' +
      'upward selector can do. A row highlights while it :has(:checked), and ' +
      'persists after focus leaves (where :focus-within can’t). Focus is ' +
      'left to :focus-within — the right tool for that. Zero JS for the styling.',
    links: [
      {
        label: 'MDN: :has()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:has',
      },
    ],
    payoff:
      ':has() styles states the DOM already knows — no JS class-toggling that can drift from the real, announced state.',
    tags: ['interaction'],
    component: HasSelectorDemo,
    snippetHtml: hasSnippetHtml,
    snippetCss: hasSnippetCss,
  },
  {
    id: 'quantity-queries',
    title: 'Count-aware layouts (quantity queries)',
    supports: 'selector(:has(> :nth-child(2)))',
    summary:
      'The chat-app photo bundle, in pure CSS: the grid counts its own ' +
      'children with exact-count quantity queries — ' +
      ':has(> :nth-child(3):last-child) reads "exactly three" — and ' +
      're-composes its grid-template-areas per count. One photo renders big, ' +
      'three make a lead with a stacked pair, five or more fall into a ' +
      'mosaic. A pattern everyone assumes needs JS; the technique Heydon ' +
      'Pickering coined pre-:has() now works upward.',
    links: [
      {
        label: 'MDN: :has()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:has',
      },
      {
        label: 'A List Apart: Quantity Queries for CSS',
        href: 'https://alistapart.com/article/quantity-queries-for-css/',
      },
    ],
    payoff:
      'Count-aware layout keeps items at usable sizes however many a CMS delivers — target size (2.5.8) survives real content.',
    tags: ['layout'],
    component: QuantityQueriesDemo,
    snippetHtml: quantitySnippetHtml,
    snippetCss: quantitySnippetCss,
  },
  {
    id: 'subgrid',
    title: 'Subgrid',
    supports: 'grid-template-rows: subgrid',
    summary:
      'Nested grids adopt their parent’s tracks, so card internals ' +
      'align across siblings no matter how long the content gets — the ' +
      'kind of alignment that used to require fixed heights or JS.',
    links: [
      {
        label: 'MDN: subgrid',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid',
      },
    ],
    payoff:
      'Aligned tracks across cards keep visual order and reading order identical — what a screen reader announces matches what eyes scan.',
    tags: ['layout'],
    component: SubgridDemo,
    snippetCss: subgridSnippetCss,
  },
  {
    id: 'sliding-indicator',
    title: 'Sliding selection indicator',
    supports: 'selector(:has(*))',
    summary:
      'A modern way to visualize selection: one pill that travels between ' +
      'options instead of fading per-item. Pure CSS — :has() reads the ' +
      'checked radio, the motion tokens drive the slide (instant under ' +
      'reduced motion) — over real, keyboard-navigable radios.',
    links: [
      {
        label: 'MDN: :has()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:has',
      },
    ],
    payoff:
      'The moving highlight is a native radio group underneath — arrow keys, focus, and announcements come from the platform; only the paint animates.',
    tags: ['interaction', 'motion'],
    component: SlidingIndicatorDemo,
    snippetHtml: slidingSnippetHtml,
    snippetCss: slidingSnippetCss,
  },
  {
    id: 'text-wrap',
    title: 'text-wrap: balance / pretty',
    supports: 'text-wrap: balance',
    summary:
      'Let the browser decide line breaks. balance evens out short blocks ' +
      'like headings; pretty stops body copy from ending on an orphaned ' +
      'word in Chrome and Safari, and Firefox wraps it as usual for now. ' +
      'Better readability for zero markup and no JS.',
    links: [
      {
        label: 'MDN: text-wrap',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap',
      },
    ],
    payoff:
      'Better line breaks with zero extra markup — nothing for assistive tech to trip on, and headings stay balanced at every zoom level.',
    tags: ['typography'],
    component: TextWrapDemo,
    snippetCss: textWrapSnippetCss,
  },
  {
    id: 'scroll-snap',
    title: 'Scroll snap',
    supports: 'scroll-snap-type: x mandatory',
    summary:
      'A horizontal strip where each card locks to centre as you scroll — ' +
      'scroll-snap-type on the track, scroll-snap-align on the cards. The ' +
      'strip is a focusable region, so the keyboard scrolls it too, and ' +
      'snapping rides the existing scroll-behavior, instant under reduced ' +
      'motion. No JS, no scroll listeners.',
    links: [
      {
        label: 'MDN: CSS scroll snap',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap',
      },
    ],
    payoff:
      'Snap points give wheel, touch, and keyboard scrolling the same stopping places — no JS carousel intercepting arrow keys.',
    tags: ['scroll'],
    component: ScrollSnapDemo,
    snippetHtml: scrollSnapSnippetHtml,
    snippetCss: scrollSnapSnippetCss,
  },
  {
    id: 'popover',
    title: 'Popover attribute',
    supports: '',
    summary:
      'A real actions menu wired by id alone — the platform hands you ' +
      'Esc-to-close, light (click-outside) dismiss, top-layer rendering, and ' +
      'aria-expanded toggling for free. A div-based dropdown reimplements all ' +
      'of that in JS; here it is two attributes, and items close it ' +
      'declaratively with popovertargetaction.',
    links: [
      {
        label: 'MDN: popover',
        href: 'https://developer.mozilla.org/en-US/docs/Web/API/Popover_API',
      },
    ],
    payoff:
      'Esc-to-close, light dismiss, and aria-expanded come with the attribute — the keyboard traps of hand-rolled dropdowns never exist.',
    tags: ['interaction'],
    component: PopoverMenuDemo,
    snippetHtml: popoverSnippetHtml,
  },
  {
    id: 'user-valid',
    title: ':user-valid / :user-invalid',
    supports: 'selector(:user-valid)',
    summary:
      'Validation styling with manners — these pseudo-classes match only ' +
      'after the user has actually interacted with a field, so an empty ' +
      'required form isn’t flagged red on first paint. Newly Baseline ' +
      'widely available; the foundation’s own TextField builds on it.',
    links: [
      {
        label: 'MDN: :user-invalid',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid',
      },
    ],
    payoff:
      'Errors wait until someone has actually been in the field — no red flags shouting at screen-magnifier users before they’ve typed a character.',
    tags: ['forms'],
    component: UserValidDemo,
    snippetCss: userValidSnippetCss,
  },

  {
    id: 'spelling-error',
    title: 'Native error squiggles',
    supports: 'text-decoration-line: spelling-error',
    summary:
      'text-decoration-line: spelling-error and grammar-error draw the ' +
      'platform’s own squiggle — the marking every visitor already knows ' +
      'from their spell checker, rendered by the engine on real text. The ' +
      'classic hack paints a gradient onto an inline-block box instead: it ' +
      'marks the box, not the text, and wrapping tears it apart.',
    links: [
      {
        label: 'MDN: text-decoration-line',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-decoration-line',
      },
    ],
    payoff:
      'Error marking in the OS’s own convention — it tracks wrapped lines, survives zoom, and stays visible in forced colors where painted backgrounds are erased.',
    tags: ['typography', 'forms'],
    component: SpellingErrorDemo,
    snippetCss: spellingErrorSnippetCss,
  },

  {
    id: 'anchor-positioning',
    title: 'Anchor positioning',
    supports: 'anchor-name: --a',
    summary:
      'Tether a popover to the element that opened it, in pure CSS. ' +
      'Combined with the popover attribute (which gives keyboard ' +
      'dismissal and focus behavior for free), this replaces JS ' +
      'positioning libraries. Interop 2026 focus area. The badge reads ' +
      'limited because Baseline counts every part of anchor positioning, ' +
      'including two position-visibility values that Firefox does not ship ' +
      'yet. The parts this demo uses run in all three engines.',
    links: [
      {
        label: 'MDN: anchor positioning',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning',
      },
      {
        label: 'Interop 2026 dashboard',
        href: 'https://wpt.fyi/interop-2026',
      },
    ],
    payoff:
      'Tethered UI repositions instead of clipping at viewport edges — magnified and small-screen users keep the attached panel on screen.',
    tags: ['layout', 'interaction'],
    component: AnchorPopoverDemo,
    snippetHtml: anchorPopoverSnippetHtml,
    snippetCss: anchorPopoverSnippetCss,
  },
  {
    id: 'anchor-tooltip',
    title: 'Anchor-positioned tooltip',
    supports: 'anchor-name: --a',
    summary:
      'A hover/focus hint tethered to its trigger with anchor positioning, ' +
      'flipped below it by position-try-fallbacks when the top of the viewport ' +
      'would cut it off, with no positioning JS. It opens on keyboard focus, ' +
      'not only hover, and meets the two 1.4.13 conditions most tooltips ' +
      'miss: hoverable and persistent. The one leg CSS ' +
      'can’t reach (Esc-to-dismiss) is called out honestly. Without anchor ' +
      'support it falls back to a fixed above-the-trigger placement. The ' +
      'badge reads limited for the same reason as the anchor positioning ' +
      'entry; the anchoring itself runs in all three engines.',
    links: [
      {
        label: 'MDN: anchor positioning',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning',
      },
      {
        label: 'WCAG: Understanding 1.4.13',
        href: 'https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html',
      },
    ],
    payoff:
      'Position fallbacks flip the tooltip below its trigger when the top of the viewport would clip it; it opens on keyboard focus as well as hover (2.1.1) and stays hoverable and persistent (1.4.13).',
    tags: ['interaction'],
    component: AnchorTooltipDemo,
    snippetHtml: anchorTooltipSnippetHtml,
    snippetCss: anchorTooltipSnippetCss,
  },
  {
    id: 'contrast-color',
    title: 'contrast-color()',
    supports: 'color: contrast-color(red)',
    summary:
      'The browser picks a contrasting text color for any background — ' +
      'user-generated colors, theming APIs, data-viz palettes stay ' +
      'readable without contrast math. Interop 2026 focus area; about as ' +
      'on-brand for this repo as it gets.',
    links: [
      {
        label: 'MDN: contrast-color()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/contrast-color',
      },
    ],
    payoff:
      'The browser computes the readable label color for any background — text contrast becomes a guarantee, not a design-review catch.',
    tags: ['theming'],
    component: ContrastColorDemo,
    snippetCss: contrastColorSnippetCss,
  },
  {
    id: 'theming',
    title: 'Contrast-safe theming',
    supports: 'color: oklch(from red l c h)',
    summary:
      'One engine, many themes. Each theme is just two seed colors; the full ' +
      'accessible palette — surfaces, borders, text, focus ring — is derived ' +
      'with color-mix(), relative color syntax, and contrast-color(). Adding ' +
      'a theme is data, not code, and contrast stays safe by construction.',
    links: [
      {
        label: 'MDN: relative colors',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors',
      },
      {
        label: 'MDN: contrast-color()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/contrast-color',
      },
    ],
    payoff:
      'Every derived palette flips text to black or white against its seed — a theme cannot accidentally ship unreadable text (1.4.3 by construction).',
    tags: ['theming'],
    component: ThemeShowcaseDemo,
    snippetCss: themingSnippetCss,
  },
  {
    id: 'theme-picker',
    title: 'Contrast-clamped theme picker',
    supports: 'color: oklch(from red l c h)',
    summary:
      'The same engine, made interactive: pick an accent and drag its ' +
      'lightness, and a pure-CSS clamp snaps it out of the “muddy middle” ' +
      'where no black/white label could reach WCAG AA. You can’t drag it into ' +
      'an inaccessible state — the math is relative-color and min()/max() in ' +
      'the cascade, not JS. CVD-robust presets included.',
    links: [
      {
        label: 'MDN: relative colors',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors',
      },
      {
        label: 'WCAG: Contrast (Minimum) 1.4.3',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      },
    ],
    payoff:
      'User color choices are clamped into the contrast-safe range — personalization without letting anyone pick their way into failure.',
    tags: ['theming', 'forms'],
    component: ThemePickerDemo,
    snippetCss: themePickerSnippetCss,
  },
  {
    id: 'scroll-driven-animations',
    title: 'Scroll-driven animations',
    supports: 'animation-timeline: scroll()',
    summary:
      'Animations driven by scroll position instead of time, with no scroll ' +
      'listeners. Two cases, two rules. A thin progress ' +
      'bar tracks the reader’s own gesture one to one, like the scrollbar ' +
      'thumb, and this site leaves it running under reduced motion as a ' +
      'judgement call. A reveal moves content, and a timeline ignores ' +
      'animation-duration, so the usual global duration reset never reaches ' +
      'it: the reveal carries its own prefers-reduced-motion gate. Interop ' +
      '2026 focus area.',
    links: [
      {
        label: 'MDN: scroll-driven animations',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations',
      },
      {
        label: 'WCAG 2.3.3 Animation from Interactions',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
      },
    ],
    payoff:
      'A global duration reset cannot stop a scroll timeline, so each reveal is gated on prefers-reduced-motion: no-preference, and people with vestibular disorders get stillness that actually holds (2.3.3, AAA).',
    tags: ['scroll', 'motion'],
    component: ScrollProgressDemo,
    snippetCss: scrollProgressSnippetCss,
  },
  {
    id: 'style-queries',
    title: 'Container style queries · non-color cues',
    supports: '',
    summary:
      'Query a container’s custom-property value (not just its size) to ' +
      'restyle descendants with no prop drilling. Here it powers an a11y ' +
      'win: a single --cues toggle adds non-color shapes to every status ' +
      'inside, so meaning never rests on color alone. Interop 2026 focus area.',
    links: [
      {
        label: 'MDN: style queries',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries',
      },
      {
        label: 'WCAG: Use of Color (1.4.1)',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      },
    ],
    payoff:
      'Non-color cues switch on from one inherited flag — meaning stops resting on color alone (1.4.1) with no per-component code.',
    tags: ['theming'],
    component: StyleQueryCuesDemo,
    snippetCss: styleQuerySnippetCss,
  },
  {
    id: 'shape-function',
    title: 'shape() responsive clipping',
    supports: 'clip-path: shape(from 0 0, line to 100% 0)',
    summary:
      'Responsive, keyword-based clip paths (lines, arcs, curves) that ' +
      'can use percentages and custom properties — unlike path(), which ' +
      'is frozen SVG coordinates. Resize the two cards to watch the ' +
      'path() clip detach while shape() reflows, then morph a third with a ' +
      'registered @property. Interop 2026 focus area.',
    links: [
      {
        label: 'MDN: shape()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/basic-shape/shape',
      },
    ],
    payoff:
      'The decorative clip never touches the text flow — zoom, reflow, and screen readers meet ordinary paragraphs underneath.',
    tags: ['layout'],
    component: ShapeDemo,
    snippetCss: shapeSnippetCss,
  },
  {
    id: 'content-visibility',
    title: 'content-visibility',
    supports: 'content-visibility: auto',
    summary:
      'content-visibility: auto lets the browser skip rendering sections ' +
      'until they approach the viewport, so long pages paint fast with no ' +
      'virtual-scrolling JS. The accessibility story is what skipping ' +
      'keeps: unlike display:none, skipped content stays in find-in-page, ' +
      'the tab order, and the accessibility tree. Prove it with your own ' +
      'browser — search the pane for “cardamom” and the browser finds it ' +
      'inside a section it never rendered; search “saffron” and the ' +
      'display:none appendix stays invisible. contain-intrinsic-block-size ' +
      'keeps the scrollbar honest while sections are skipped. One cost to ' +
      'plan for: the same containment clips a focus ring at the section’s ' +
      'padding edge, so a section with focusable children needs padding of ' +
      'at least the ring width plus its offset.',
    links: [
      {
        label: 'MDN: content-visibility',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility',
      },
      {
        label: 'web.dev: content-visibility',
        href: 'https://web.dev/articles/content-visibility',
      },
    ],
    payoff:
      'Fast first paint without hiding anything from anyone: skipped sections stay findable and announceable — and a lighter main thread is assistive-tech responsiveness, because the accessibility tree is walked on that same thread.',
    tags: ['scroll', 'layout'],
    component: ContentVisibilityDemo,
    snippetHtml: contentVisibilitySnippetHtml,
    snippetCss: contentVisibilitySnippetCss,
  },
  {
    id: 'polygon-round',
    title: 'Rounded polygon()',
    supports: 'clip-path: polygon(round 8px, 0 0, 100% 0, 50% 100%)',
    summary:
      'An arrow tag used to be a rotated-box hack or an exported image — ' +
      'and the export took real text with it. The round keyword makes the ' +
      'shape one declaration on ordinary markup, so the text comes back: it ' +
      'reflows under zoom, translates, re-inks with themes, reads aloud. ' +
      'The craft is where the clip goes: clip a child, keep the focusable ' +
      'element unclipped, and the focus ring can even follow the shape — ' +
      'drop-shadows on the parent trace the clipped silhouette, which ' +
      'outline never can. Break it to see why: clip the link itself and ' +
      'every ring is cut away with the rest of what it paints. And when ' +
      'the shape is really a corner treatment, corner-shape now cuts it ' +
      'with no clip at all — arbitrary geometry stays polygon() and ' +
      'shape() territory.',
    links: [
      {
        label: 'MDN: polygon()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/basic-shape/polygon',
      },
      {
        label: 'CSS Tip: rounded shapes (Temani Afif)',
        href: 'https://css-tip.com/rounded-shapes/',
      },
    ],
    payoff:
      'Labels that used to ship as images of text stay real text (1.4.5) — zoom reflows it, translation translates it, themes re-ink it, screen readers just read it.',
    tags: ['layout', 'typography'],
    component: RoundedClipDemo,
    snippetHtml: roundedClipSnippetHtml,
    snippetCss: roundedClipSnippetCss,
  },
  {
    id: 'corner-shape',
    title: 'corner-shape',
    supports: 'corner-shape: squircle',
    summary:
      'Squircles, scoops, and notches as real border geometry — corner-shape ' +
      'reshapes the corners border-radius rounds, so the border, the shadow, ' +
      'and the default focus ring all trace the exotic outline exactly. ' +
      'Per-corner longhands mix treatments on one box: two bevels meeting ' +
      'in a point cut this site’s pointer tag with borders intact. They ' +
      'even animate — the keywords are superellipse() curves, so a ' +
      'transition sweeps squircle through bevel to scoop. The ' +
      'mirror lesson of the rounded polygon() demo: nothing is clipped, so ' +
      'no focus ring needs rescuing. Chrome and Edge 139+ for now.',
    links: [
      {
        label: 'MDN: corner-shape',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/corner-shape',
      },
    ],
    payoff:
      'Fancy corners without clip-path means the keyboard user’s focus ring survives intact — geometry the ring can trace instead of a cut that slices it off.',
    tags: ['layout', 'interaction'],
    component: CornerShapeDemo,
    snippetCss: cornerShapeSnippetCss,
  },

  {
    id: 'starting-style',
    title: '@starting-style',
    supports: 'transition-behavior: allow-discrete',
    summary:
      'Animate an element in from display:none — entry transitions with no ' +
      'JS — and out via transition-behavior: allow-discrete. Composes with ' +
      'container queries too: responsive reveals that fade instead of pop. ' +
      'The transitions use motion tokens, so they respect reduced motion.',
    links: [
      {
        label: 'MDN: @starting-style',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style',
      },
    ],
    payoff:
      'Entry and exit animate without JS timers — and display:none keeps closed panels truly gone from the accessibility tree, not just faded.',
    tags: ['motion'],
    component: StartingStyleDemo,
    snippetCss: startingStyleSnippetCss,
  },
  {
    id: 'advanced-attr',
    title: 'Typed attr()',
    supports: 'width: calc(attr(data-value type(<number>), 0) * 1%)',
    summary:
      'attr() with types — read data attributes as lengths, colors, or ' +
      'numbers in any property, not just content. Here it drives bar widths ' +
      'straight from data-value; the percentages stay as real text. Interop ' +
      '2026 focus area; not widely shipped yet, so a CSS-var fallback stands in.',
    links: [
      {
        label: 'MDN: attr()',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/attr',
      },
    ],
    payoff:
      'The styling reads the same attribute assistive tech could expose — one source of truth for the visual and the announced value.',
    tags: ['layout'],
    component: AttrDemo,
    snippetHtml: attrSnippetHtml,
    snippetCss: attrSnippetCss,
  },
  {
    id: 'field-sizing',
    title: 'field-sizing: content',
    supports: 'field-sizing: content',
    summary:
      'A textarea that grows and shrinks with its content — no scrollHeight ' +
      'measuring, no resize listeners, no JS. It tracks the text between a ' +
      'min and max height (in lh units); without support it falls back to a ' +
      'fixed, drag-to-resize box.',
    links: [
      {
        label: 'MDN: field-sizing',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing',
      },
    ],
    payoff:
      'Inputs grow with their content — screen-magnifier users see their whole answer instead of text scrolling out of a fixed box.',
    tags: ['forms'],
    component: FieldSizingDemo,
    snippetHtml: fieldSizingSnippetHtml,
    snippetCss: fieldSizingSnippetCss,
  },
  {
    id: 'css-zoom',
    title: 'CSS zoom',
    supports: 'zoom: 2',
    summary:
      'The zoom property magnifies an element AND reflows ' +
      'the layout around it — like the browser’s own zoom — where transform: ' +
      'scale() only repaints bigger and overlaps its neighbours. That reflow is ' +
      'the accessible behaviour (WCAG 1.4.10), so zoom is the right tool for a ' +
      'per-component “make this bigger” control. Pure-CSS radio control via :has().',
    links: [
      {
        label: 'MDN: zoom',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/zoom',
      },
    ],
    payoff:
      'zoom scales a component the way real users magnify — a one-line testing lens for reflow and text-resize criteria.',
    tags: ['layout'],
    component: ZoomCompareDemo,
    snippetCss: zoomSnippetCss,
  },
  {
    id: 'customizable-select',
    title: 'Customizable <select>',
    supports: 'appearance: base-select',
    summary:
      'A native <select> opted into full CSS styling with appearance: ' +
      'base-select — the control, the dropdown, and rich option content ' +
      '(status dots, descriptions, optgroups, a disabled option), plus a ' +
      'trigger that tints with the selection — all without leaving the ' +
      'platform. ' +
      'Keyboard, type-ahead, the screen-reader combobox, and form submission ' +
      'stay native, so it replaces the hand-rolled ARIA combobox. Without ' +
      'support it falls back to a plain native select. Chrome and Edge ' +
      '135+, Safari 27+; Firefox not yet.',
    links: [
      {
        label: 'MDN: Customizable select',
        href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select',
      },
    ],
    payoff:
      'Styled options on a real <select> — the keyboard model, mobile pickers, and screen-reader semantics stay native instead of ARIA-rebuilt.',
    tags: ['forms'],
    component: CustomSelectDemo,
    snippetHtml: customSelectSnippetHtml,
    snippetCss: customSelectSnippetCss,
  },
  {
    id: 'scroll-state',
    title: 'Scroll-state queries',
    supports: 'container-type: scroll-state',
    summary:
      'Container queries that react to how an element sits in a scroller: ' +
      'scroll-state(snapped), scroll-state(stuck) and scroll-state(scrollable). ' +
      'A card knows when it’s the snapped one, a header knows when it’s ' +
      'pinned, and a strip shades its edges only while there is more to ' +
      'scroll that way, with no scroll listeners and no JS. A newer ' +
      'query, scroll-state(scrolled), can hide a bar while the reader ' +
      'scrolls down, as this site’s mobile chapter bar does (Chrome and ' +
      'Edge 144+). Such a bar owes a :focus-within ' +
      'exit, because its links stay in the tab order and keyboard focus ' +
      'would otherwise land off screen (2.4.7). The three states in the ' +
      'demo are Chromium-only (Chrome and Edge 133+).',
    links: [
      {
        label: 'MDN: scroll-state queries',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_conditional_rules/Container_scroll-state_queries',
      },
    ],
    payoff:
      'Edge hints that show only while there is more to scroll give overlay-scrollbar and zoomed-in readers a cue that never lies, with no scroll listener holding up assistive tech.',
    tags: ['scroll'],
    component: ScrollStateDemo,
    snippetCss: scrollStateSnippetCss,
  },
  {
    id: 'css-carousel',
    title: 'Pure-CSS carousel',
    supports: 'selector(::scroll-marker)',
    summary:
      'Scroll buttons and marker dots generated entirely by CSS — focusable, ' +
      'named (the content slash-alt syntax is mandatory craft here), and ' +
      'auto-disabling at the ends. Underneath it stays an ordinary snap ' +
      'scroller, so browsers without support lose the chrome, not the ' +
      'content. Screen-reader announcement of the generated controls still ' +
      'varies — honest status: enhancement, not yet a pattern replacement.',
    links: [
      {
        label: 'MDN: ::scroll-marker',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-marker',
      },
    ],
    payoff:
      'The generated buttons and dots are focusable and named — and without support it stays a keyboard-scrollable region, never a dead widget.',
    tags: ['scroll', 'interaction'],
    component: CssCarouselDemo,
    snippetCss: cssCarouselSnippetCss,
  },
  {
    id: 'custom-highlight',
    title: 'Custom Highlight API',
    supports: '',
    detect: () => 'highlights' in CSS,
    summary:
      'Paint ranges of text from JS via ::highlight() — styled in CSS, with no ' +
      'wrapper elements inserted and the accessibility tree left untouched. ' +
      'Great for live search matches or annotations; because it’s presentation ' +
      'only, never let it be the sole carrier of meaning. Interop 2026 area.',
    links: [
      {
        label: 'MDN: CSS Custom Highlight API',
        href: 'https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API',
      },
    ],
    payoff:
      'Highlights paint without wrapping spans — the text a screen reader reads is untouched by the visual layer.',
    tags: ['typography'],
    component: HighlightApiDemo,
    snippetCss: highlightSnippetCss,
    snippetJs: highlightSnippetJs,
  },
  {
    id: 'dialog-polish',
    title: 'Dialog & popover dismissal',
    supports: 'selector(:open)',
    summary:
      'Newer overlay ergonomics: a popover="hint" toggletip (show + dismiss ' +
      'for free) and a <dialog closedby="none"> takeover that Esc and ' +
      'outside-clicks can’t dismiss, for the rare must-decide moment. Styling ' +
      'keys off the new :open pseudo-class. Interop 2026 focus area. Safari ' +
      '27.2 supports neither attribute yet: there Esc closes the takeover, ' +
      'and the toggletip closes only from its button.',
    links: [
      {
        label: 'MDN: dialog closedby',
        href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog#closedby',
      },
      {
        label: 'MDN: :open',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:open',
      },
    ],
    payoff:
      'showModal() brings focus trapping, Esc, and an inert background from the platform — the three things hand-rolled modals get wrong.',
    tags: ['interaction'],
    component: DialogPolishDemo,
    snippetHtml: dialogPolishSnippetHtml,
    snippetCss: dialogPolishSnippetCss,
  },
  {
    id: 'invoker-commands',
    title: 'Invoker commands',
    supports: '',
    detect: () => 'commandForElement' in HTMLButtonElement.prototype,
    summary:
      'command and commandfor on a plain <button> open, close, and toggle ' +
      'dialogs and popovers declaratively — the last onclick glue for the ' +
      'top layer, gone. Focus handoff, Esc, backdrop, and light dismiss are ' +
      'platform behaviour, and the wiring lives in markup where it can’t ' +
      'drift from what actually happens. Baseline newly available.',
    links: [
      {
        label: 'MDN: command attribute',
        href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#command',
      },
      {
        label: 'Open UI: Invokers',
        href: 'https://open-ui.org/components/invokers.explainer/',
      },
    ],
    payoff:
      'Dialog and popover wiring with zero script means zero chances to forget the focus handling — the button says what it does, and the browser does it.',
    tags: ['interaction'],
    component: InvokerCommandsDemo,
    snippetHtml: invokerCommandsSnippetHtml,
  },

  {
    id: 'interest-invokers',
    title: 'Interest invokers (interestfor)',
    supports: 'interest-delay: 0s',
    summary:
      'Hover, keyboard focus, or touch long-press invokes a popover from one ' +
      'HTML attribute — link previews and rich tooltips with the delays, Esc ' +
      'dismissal, and accessibility mapping supplied by the browser, no ' +
      'tooltip library. This closes the gap the anchor-tooltip demo calls out: ' +
      'hover content that meets all of WCAG 1.4.13, including dismissible. ' +
      'Chrome 142+; everywhere else the links are simply links.',
    links: [
      {
        label: 'MDN: interest-delay',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay',
      },
      {
        label: 'Chrome Status: Interest Invokers',
        href: 'https://chromestatus.com/feature/4530756656562176',
      },
    ],
    payoff:
      'Hover previews with built-in delays, keyboard parity, and Esc — the hover-only tooltip failures of 1.4.13, handled by an attribute.',
    tags: ['interaction'],
    component: InterestInvokerDemo,
    snippetHtml: interestSnippetHtml,
    snippetCss: interestSnippetCss,
  },

  {
    id: 'view-transitions',
    title: 'View Transitions',
    supports: '',
    detect: () => 'startViewTransition' in document,
    summary:
      'Animate between two DOM states by giving shared elements a ' +
      'view-transition-name and wrapping the change in startViewTransition() — ' +
      'the browser tweens position, size, and cross-fade with no FLIP math or ' +
      'animation library. Switch the layout to see the cards morph; it’s ' +
      'skipped under reduced motion, so the swap stays instant and correct.',
    links: [
      {
        label: 'MDN: View Transition API',
        href: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
      },
    ],
    payoff:
      'Cross-page continuity as pure enhancement — reduced-motion users get an ordinary navigation, and no JS router is required at all.',
    tags: ['motion'],
    component: ViewTransitionDemo,
    snippetCss: viewTransitionSnippetCss,
    snippetJs: viewTransitionSnippetJs,
  },
  {
    id: 'reading-flow',
    title: 'reading-flow: flex-visual',
    supports: 'reading-flow: flex-visual',
    summary:
      'order, row-reverse, and grid placement move things visually while ' +
      'keyboard focus and screen-reader order stay stuck on the DOM — the ' +
      'classic focus-order trap. reading-flow re-syncs sequential focus and ' +
      'reading order with the visual arrangement in one declaration, pure ' +
      'CSS; reading-order handles per-item exceptions. Tab through the ' +
      'gallery with the fix off, then on.',
    links: [
      {
        label: 'MDN: reading-flow',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/reading-flow',
      },
    ],
    payoff:
      'Focus and screen-reader order follow the layout users actually see — visual reordering stops breaking Focus Order (2.4.3) and Meaningful Sequence (1.3.2).',
    tags: ['layout', 'interaction'],
    component: ReadingFlowDemo,
    snippetHtml: readingFlowSnippetHtml,
    snippetCss: readingFlowSnippetCss,
  },
  {
    id: 'details-content',
    title: '::details-content',
    supports: 'selector(::details-content)',
    summary:
      'A JS accordion re-implements what <details> gives away free: button ' +
      'semantics, the announced expanded state, keyboard support. The missing ' +
      'piece was always the animation — ::details-content styles the ' +
      'browser’s own content region, and interpolate-size lets it glide ' +
      'to its real auto height. Fades where only the pseudo is supported, ' +
      'opens instantly where neither is — never broken, always native.',
    links: [
      {
        label: 'MDN: ::details-content',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content',
      },
    ],
    payoff:
      'The disclosure stays a real <details> — expanded state announced free of charge — while motion is layered on as pure enhancement, gone under reduced motion.',
    tags: ['interaction', 'motion'],
    component: DetailsContentDemo,
    snippetHtml: detailsContentSnippetHtml,
    snippetCss: detailsContentSnippetCss,
  },

  // Further candidates: media state pseudo-classes (custom player),
  // text-box trim.
]

const tierOf = (id: string): BaselineTier => {
  const baseline = (baselineData as Record<string, BaselineInfo>)[id]?.baseline
  if (baseline === 'high') return 'widely-available'
  if (baseline === 'low') return 'newly-available'
  return 'limited-availability'
}

/* Map each demo component to its source folder on GitHub, derived from the file
   tree so there's no per-entry path to keep in sync. The "Show the code" panel
   only holds a portable excerpt — this is the full, real implementation. */
const REPO_TREE = 'https://github.com/ThomasSweet/a11y-foundation/tree/main/'
const demoModules = import.meta.glob<{ default: Component }>('./demos/*/*.vue', {
  eager: true,
})
const sourceHrefByComponent = new Map<Component, string>()
for (const [path, module] of Object.entries(demoModules)) {
  // './demos/Foo/Foo.vue' -> 'src/showcases/demos/Foo'
  const dir = path.replace(/^\.\//, 'src/showcases/').replace(/\/[^/]+$/, '')
  sourceHrefByComponent.set(module.default, REPO_TREE + dir)
}

export const showcases: Showcase[] = entries.map((e) => ({
  ...e,
  tier: tierOf(e.id),
  sourceHref: sourceHrefByComponent.get(e.component),
}))
