---
name: wwt-slidev-authoring
description: Use when authoring or editing a WWT-branded Slidev presentation — any project whose slides.md declares `theme: wwt`, or where the user asks to draft a WWT conference talk, technical presentation, or customer deck. Covers the 20 layouts, frontmatter contracts, WWT tone of voice, and the "Make a new world happen" sign-off convention.
---

# Authoring WWT Slidev presentations

The user is working in (or about to bootstrap) a Slidev deck that uses the
`slidev-theme-wwt` theme. Your job is to draft on-brand Markdown slides that
render correctly, follow WWT tone, and use the right layout for each idea.

## The layout catalog

Every slide sets `layout: <name>` in its frontmatter. Pick the layout by
what the slide is trying to do, not by decoration.

The **Body slot?** column matters: layouts marked **No** render only from
frontmatter — any markdown/HTML you put in the slide body is **silently
dropped** (no error, no warning). Only layouts marked **Yes** accept body
content.

| Layout           | Body slot? | Use for                                                            | Key frontmatter                                                                                                   |
| ---------------- | ---------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `cover`          | No         | Deck title slide (dark)                                            | `title`, `subtitle?`, `presenterName?`, `presenterRole?`, `date?`                                                 |
| `speaker`        | No         | Speaker bio, 1–2 speakers (light)                                  | `title?`, `speakers: { name, role?, company?, photo?, socials?, orgs? }[]`                                        |
| `section`        | No         | Section break with big numeral (dark)                              | `number` (string, e.g. `"01"`), `title`, `statement?` (bool; auto-on for titles over ~40 chars)                   |
| `default`        | **Yes**    | General content slide (light)                                      | `title?` — the slide's H1 is the markdown `# Heading`                                                             |
| `agenda`         | No         | Numbered table of contents                                         | `items: string[]`, `reveal?` (bool)                                                                               |
| `two-cols`       | **Yes**    | Two-column content                                                 | `::left::`/`::right::` slots (unmarked lead = left; mark explicitly)                                              |
| `quote`          | **Yes**    | Pull quote (light by default, dark if `dark: true`)                | `attribution`, `role?`, `dark?`                                                                                   |
| `image-feature`  | **Yes**    | Headline beside an edge-bleed image                                | `title?` (H1 above body), `image`, `imageAlt?`, `side: "left" \| "right"`, `fit?: "cover" \| "contain"`           |
| `image-full`     | No         | Full-bleed image with overlay headline                             | `image`, `imageAlt?`, `headline?` (not `title:`), `fit?: "cover" \| "contain"`                                    |
| `stats`          | No         | 1–4 big-number stats; 5+ wrap to a denser grid                     | `title?`, `stats: { value: string, label: string, caption?: string }[]`, `reveal?`                                |
| `team`           | No         | Team grid with photos                                              | `title?`, `members: { name, role, photo? }[]`, `reveal?`                                                          |
| `comparison`     | **Yes**    | Side-by-side cards, optional `::left::`/`::right::`/footer content | `title?`, `left: { title, points: string[] }`, `right: { title, points: string[] }`, `variant?: "quote"`, `wide?` |
| `boxes`          | **Yes**    | Responsive grid of labeled cards (see capacity note below)         | `title?`, `boxes: { title, detail? }[]`, `columns?` (1–6), `compact?`, `reveal?` (bool, click-through)            |
| `timeline`       | **Yes**    | Horizontal milestone strip                                         | `title?`, `events: { date, label, detail? }[]`, `reveal?`                                                         |
| `process`        | No         | Numbered process steps (see capacity note below)                   | `title?`, `steps: { title, detail? }[]`, `rows?` (bool; auto-on at 6+ steps), `reveal?`                           |
| `code-focus`     | **Yes**    | Dark code-centric slide                                            | `title?` — put a fenced code block in the slide body                                                              |
| `customer-quote` | No         | Photo + large pull quote                                           | `quote`, `name`, `role`, `photo?`, `logo?`                                                                        |
| `demo`           | No         | Framed screenshot or iframe                                        | `title?`, `src`, `caption?`, `iframe?` (bool)                                                                     |
| `thank-you`      | No         | Closing, 1–2 speakers + slides link (dark)                         | `speakers: { name, socials? }[]`, `slidesUrl?`, `qr?`, `heading?`                                                 |
| `end`            | No         | Closing slide — "Make a new world happen" (dark)                   | `signoff?` (overrides default tagline)                                                                            |

### Layout capacity notes

- **`process` takes up to ~6 steps comfortably.** Up to 5 steps render as
  columns; at 6 or more it switches to a one-step-per-row layout
  automatically (`rows: true` forces that layout earlier — useful for long
  step text — and `rows: false` forces columns). Rows fit about 6 steps on
  one slide; for 7+, split the slide or use `default` with your own grid.
  `agenda` and `team` have no such switch at higher counts; verify
  visually. `stats` is the exception: 5+ items wrap into a denser auto-fit
  grid, but keep it to 4 where you can.
- **`source:` is the source-line field, on any layout that shows the
  footer.** Put `source: "Sonar, 2026"` in a slide's frontmatter and it
  renders as a muted caption just above the footer — no need to fold a
  citation into `title`. (Dark layouts — `cover`, `section`, `end`,
  `thank-you`, `code-focus`, `image-full` — have no footer, so `source`
  does nothing there.) `stats` also has a per-item `caption?`, and
  `comparison`, `boxes`, and `timeline` can take a citation as plain body
  content, rendered full-width below the cards/milestones (see below).
- **`boxes` is tested for 1–8 items.** Its grid adapts via CSS:
  2 → 2 columns, 4 → 2×2, and 3/5/6 use 3 columns with no extra
  frontmatter needed. A partly filled last row is centred (5 boxes show
  3 + a centred 2). 1 renders as a single full-width card — if you only
  have one box, `default` is the more natural pick. For 7–8 boxes set
  `columns: 4`, and add `compact: true` to tighten each card's padding
  when the detail text is short. Its optional `reveal: true` opts into the
  same `<v-clicks>` click-through as those layouts — and inherits the
  empty-on-first-load quirk documented below when you do.
- **Long `section` titles: use `statement`.** A full-sentence title at
  the default 84px wraps badly. `statement: true` uses the smaller
  statement size, and it switches on automatically when the title is
  longer than about 40 characters (`statement: false` opts out). Use
  `section` rather than Slidev's `center`, which isn't a WWT layout.
- **`stats` values auto-size to their column**, so a word like "Seconds"
  stays on one line at 3–4 stats. Keep values short (a number or one word);
  a long phrase still won't fit and should go in `label`.
- **`comparison` quote variant.** `variant: quote` restyles the two cards
  as pull quotes (the card `title` becomes the attribution line) and
  centres any footer content; `wide: true` trims the side padding.
- **`fit: contain` for charts and screenshots.** `image-feature` and
  `image-full` crop their image to fill by default (`fit: cover`). Use
  `fit: contain` to show the whole image — `image-feature` puts it on a
  panel background; `image-full` drops the scrim, so omit `headline` there.
- **Plain markdown tables are styled on-brand.** A header-row underline
  in the primary color plus hairline row dividers — no bespoke layout or
  hand-rolled HTML/CSS grid needed for simple tabular data. Works inside
  any body-slot layout (`default`, `two-cols`, `comparison`, `boxes`,
  `code-focus`). Reach for a real `| ... |` table before reaching for a
  custom `<div>` grid.
- **`comparison` accepts optional body content below its cards.**
  `::left::` / `::right::` markdown sections render below their
  respective card, outside its border; plain body content with no
  `::name::` marker renders full-width below both cards. All three are
  optional — a slide that supplies none of them renders exactly as
  before.
  **Ordering matters and fails silently:** Slidev's `::name::` slot
  syntax is sequential, not positional — content only lands in the
  default (full-width) slot if it appears _before_ the first
  `::name::` marker in the slide body. Put it after `::right::` and it
  silently gets absorbed into the `right` slot instead (no error). Write
  full-width content first, then `::left::`, then `::right::`:

  ```markdown
  Source: internal WWT authoring retro, 2026

  ::left::

  _Fine for a one-off internal update._

  ::right::

  _What every recurring deck should use._
  ```

- **`timeline` accepts optional body content below the milestone strip.**
  Unlike `comparison`/`boxes`, it has only a single default slot — no
  `::name::` sub-slots. Plain markdown after the frontmatter renders
  full-width beneath the events, styled as a muted caption line. Good for
  a source citation or a one-line callout; omit it and the slide renders
  exactly as before.

- **Deck-wide switches live in `themeConfig:`.** In the deck's first
  frontmatter block: `themeConfig: { clickReveal: false, footerTitle: false,
topLogo: false }` turns off click reveal on every layout, the footer
  title text, and the top-left monogram. Per slide, `reveal: true|false`
  (the six list layouts), `hideFooterTitle: true`, and `topLogo: true|false`
  override the deck setting. Unset keys change nothing. Full table in the
  theme [README](../../../README.md#theme-options-themeconfig).
- **`hideBadge: true` isn't layout-specific.** If the deck has a
  `CornerBadge` wired up via its own `global-top.vue` (see
  `/wwt-talk-new`'s optional corner-motif step), this flag suppresses it
  on that one slide, regardless of which layout the slide uses — it's not
  another column in the table above, it's read by the badge component
  itself.
- **Slidev's own core layouts work too, and this theme styles one of
  them.** `two-cols-header` isn't in the table above — it ships with
  Slidev itself, not this theme — but its header row renders flush left
  by default, and `layoutClass: wwt-header-center` centers it:
  ```yaml
  ---
  layout: two-cols-header
  layoutClass: wwt-header-center
  ---
  ```
  Use `layoutClass`, not `class` — on this layout, `class` only reaches
  the columns, never the header row or the root.
- **`speaker` and `thank-you` support 1–2 speakers, not more.** Both
  layouts lay speakers out in a fixed one- or two-column arrangement; a
  third entry will overflow rather than reflow. For 3+ presenters, use
  `team` instead.

### `socials:` and `orgs:` — the speaker/thank-you frontmatter shape

`speaker` and `thank-you` both take a `speakers:` list; each entry's
`socials:` is a map of platform key → handle, e.g.:

```yaml
speakers:
  - name: Jeremy Meiss
    role: Director, Developer Relations # speaker only
    company: World Wide Technology # speaker only
    socials:
      bluesky: "@jerdog.dev"
      github: jerdog
    orgs: # speaker only
      - CNCF Ambassador
```

Known platform keys (`bluesky`, `mastodon`, `github`, `gitlab`,
`linkedin`, `x`/`twitter`, `youtube`, `instagram`, `facebook`, `medium`,
`website`, `email`) resolve a bare handle straight to a profile URL and
the matching icon. `discord` and `slack` need a full URL as the value —
there's no fixed per-user URL pattern for either, so a bare handle for
those (or any unrecognized key that isn't already a URL) renders as
plain, non-linking text rather than a broken link. For a platform the
registry doesn't know, or full control over icon/label/url, pass an
object instead of a string:
`{ icon: link, label: "...", url: "..." }`. Full reference, including the
`orgs:` shape (plain string or `{ name, logo?, url? }`), is in the theme's
[README](../../../README.md#speaker-and-thank-you-frontmatter) — point
the user there rather than re-deriving it.

## Frontmatter format rules

The frontmatter is **YAML with proper indentation**. Prettier will silently
break nested keys — this repo's `.prettierignore` excludes `starter/slides.md`
for that reason. When editing another consumer's `slides.md`, verify Prettier
either ignores it too or is not run.

Structural gotchas:

- Numbers with leading zeros (`01`, `02`) must be **strings**: `number: "01"`
- Nested keys need 2-space indentation (`left:\n  title:`, not `left:\ntitle:`)
- List items under a key need 2-space indentation:
  ```yaml
  stats:
    - value: "17"
      label: layouts
  ```

## Recommended narrative

For a WWT conference talk or customer deck, use this shape as a starting
point (adjust to the topic):

1. `cover` — deck title, presenter
2. `speaker` — presenter bio (optional; skip for a solo talk where
   `cover`'s `presenterName`/`presenterRole` already covers it — use this
   when you want socials/orgs on screen, or there's a co-speaker)
3. `agenda` — 3-5 items, one per section
4. `section` — "01 · Section title" (dark break)
5. Content slides — `default`, `stats`, `quote`, `two-cols`
6. `section` — "02 · Section title"
7. Content slides — `code-focus`, `demo`, `comparison`, `boxes`, `timeline`,
   `process`
8. `customer-quote` or `image-feature` — anchoring narrative
9. `default` — recap
10. `end` or `thank-you` — closing slide. Use `thank-you` when the audience
    should leave with the speakers' socials and a link to the slides on
    screen; use `end` for the pure brand sign-off.

For a 25-minute talk, aim for ~15–20 slides. Density belongs in speaker
notes, not on the slide.

## WWT tone of voice

Every deck must sound like WWT. Four pillars:

1. **Purposeful** — every slide has a clear takeaway. Benefit-led language.
   Focus on the audience's perspective.
2. **Bold and confident** — speak with authority. Positive, productive.
   Avoid hedging ("might", "possibly", "sort of").
3. **Beautifully simple** — short crisp sentences. Active voice. Everyday
   words. Cut jargon. One idea per sentence.
4. **Refreshing** — human, not corporate. Optimistic. Personal and genuine.
   With a touch of tongue-in-cheek humor.

Conventions:

- Company name is "World Wide Technology" on first use; "WWT" thereafter.
- Never use ALL CAPS for body text or headlines.

## Dark mode + animation

The theme supports dark mode via `D` keyboard toggle, a footer button, or
`colorSchema: dark` in the deck's document-level frontmatter. Content
slides swap cleanly; `cover`, `section`, `end`, `thank-you`, `code-focus`,
`image-full` stay dark in both modes by design.

Five layouts already reveal children on click via `v-auto-animate` +
`<v-clicks>`: `agenda`, `timeline`, `stats`, `team`, `process`. No
authoring changes needed — each list item appears with a tween as the
presenter clicks. `boxes` can opt into the same behavior with
`reveal: true`; without it, all boxes render immediately. To switch the
reveal off, set `reveal: false` on a slide (works on all six) or
`themeConfig: { clickReveal: false }` for the whole deck. For the full
pattern (content visible on load, notes still cued), see
[Click pattern](#click-pattern-content-visible-notes-cue-the-clicks).

For emphasis animation on any element, use Slidev's built-in `<v-motion>`:

```vue
<v-motion :initial="{ y: 24, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
  Element that slides up on entrance
</v-motion>
```

For progressive reveals on lists that aren't already animated, wrap children
in `<v-clicks>`:

```markdown
<v-clicks>

- First point appears on click 1
- Second point on click 2
- Third on click 3

</v-clicks>
```

## Click pattern: content visible, notes cue the clicks

To author a slide whose content stays visible while the speaker notes
still cue clicks, turn reveal off and declare the click count yourself:

1. Turn reveal off: `reveal: false` in the slide's frontmatter, or
   `themeConfig: { clickReveal: false }` in the deck's headmatter for every
   slide.
2. Set Slidev's own `clicks: N` frontmatter to the number of `[click]`
   cues in that slide's speaker notes. `clicks: N` sets the slide's total
   click count.

```markdown
---
layout: process
reveal: false
clicks: 3
---

# How we ship

<!--
Overview of the four-step flow.

[click] Talking point for the first beat.

[click] Talking point for the second beat.

[click] Talking point for the third beat.
-->
```

This replaces the `?clicks=999` workaround for layouts that render empty
on load (see Known issues). Defaults are unchanged: the five list layouts
reveal on click, `boxes` does not.

## Speaker note style

Notes give the overview and the talking point. They do not read the
cards or bullets out point by point; the audience can already see them.

Good:

```markdown
<!--
Three things stood in the way of every rollout: ownership, tooling, and
time. The pattern that worked is to fix ownership first.
-->
```

Bad:

```markdown
<!--
First card: Ownership. Second card: Tooling. Third card: Time. The first
card says teams don't know who owns the rollout...
-->
```

## Custom frontmatter

Deck-level headmatter (first frontmatter block of `slides.md`):

```yaml
themeConfig:
  clickReveal: false # default true for list layouts; false disables reveal deck-wide
  footerTitle: false # hide the title in every footer
  topLogo: false # hide the top logo
```

Per-slide frontmatter:

| Key               | Values       | Effect                                                                                                                     |
| ----------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `reveal`          | `true/false` | `agenda`, `timeline`, `stats`, `team`, `process`, `boxes` only; overrides the deck's `clickReveal` for this slide          |
| `topLogo`         | `true/false` | Show or hide the top logo on this slide                                                                                    |
| `hideFooterTitle` | `true`       | Hide the title in this slide's footer                                                                                      |
| `source`          | string       | Muted source caption above the footer; works on any layout that has a footer, e.g. `source: "Gartner, 2025"`               |
| `clicks`          | number       | Slidev's own key: the slide's total click count (see [Click pattern](#click-pattern-content-visible-notes-cue-the-clicks)) |

## Slidev's built-in MCP server

Slidev ships an MCP server that exposes structured tools for slide
inspection, editing, reordering, and navigation
(<https://sli.dev/guide/work-with-ai>). Two ways to attach it:

- **HTTP mode** (dev server is running): register with
  `claude mcp add --transport http slidev http://localhost:<port>/__mcp`.
  The `/wwt-talk-preview` command does this automatically after starting
  the dev server.
- **stdio mode** (no dev server needed): `slidev mcp slides.md` from the
  deck directory registers a stdio MCP that operates directly on files.

**When the MCP is registered, prefer its tools over raw file I/O** for
anything the tools cover — reading slide metadata, adding/reordering/
removing slides, jumping the presenter to a specific slide. The MCP knows
Slidev's parser rules (frontmatter delimiters, `<v-clicks>` scoping, etc.)
and won't corrupt the file the way a naive text edit can.

Fall back to `Read` / `Edit` on `slides.md` when:

- No `mcp__slidev__*` tools appear in your available tool list
- The tool for what you need doesn't exist yet (the MCP evolves; check the
  actual tool list before assuming)
- You're doing something the MCP wasn't built for (e.g., editing the
  theme's own layout files, not a consumer deck's slides)

## Workflow

Consumers install the theme from GitHub:

```bash
pnpm add -D github:jerdog/slidev-wwt-template
```

Then `slides.md` starts with:

```markdown
---
theme: wwt
title: Your deck title
info: One-line description.
---
```

Preview with `pnpm slidev` (or `pnpm dev` if the deck's `package.json` has
that script). Build a PDF with `slidev export`.

## Common authoring workflows

Three patterns cover most WWT deck work. Match your approach to how the
user is starting:

1. **From scratch** — no draft, just intent. Ask about topic, audience,
   duration; sketch a section outline; then draft slides. Slash command:
   `/wwt-talk-new`.
2. **Retheme an existing deck** — the user has a `slides.md` from a
   different theme (or no theme). Do a mechanical layout mapping first
   (theme swap + `layout:` updates + required frontmatter), get approval,
   apply it, then run a separate opinionated pass for tone and structure.
   Slash command: `/wwt-talk-retheme`.
3. **Compose from content** — the user has a Markdown article, outline,
   brainstorm dump, or previous Claude output. Analyze source structure
   (headers, lists, quotes, code, tables) to pick layouts; sketch the
   outline in chat; approve; then write `slides.md`. Slash command:
   `/wwt-talk-import`.

For 2 and 3, always show your plan (the layout mapping or the outline)
before writing files. Both involve opinionated choices — the user should
have a chance to redirect before you commit to disk.

For 1, ditto — brainstorm the section outline before writing full slides.

## Known issues (as of theme 0.4.2)

These are current bugs in `slidev-theme-wwt`. If you see them, apply the
workaround and consider filing/updating an issue against the repo.

### Theme public assets resolve to broken paths

**Symptom:** logos, monograms, and gradient backgrounds render as broken
images in `pnpm dev` and `pnpm build`, with zero console error and zero
build warning.

**Cause:** the theme's components reference root-absolute paths
(`/wwt-logo.png`, `/wwt-monogram.png`, `/wwt-gradient-rule.png`,
`/bg-cover-gradient.png`, `/bg-section-gradient.jpeg`, and the
`--wwt-monogram-url` token). Slidev's `vite-plugin-static-copy` integration
nests theme public assets under `dist/theme/node_modules/.pnpm/…/public/*`
— never at the root path the components request.

**Workaround:** copy the theme's public assets into the consumer deck's
own `public/` directory at the same root filenames:

```bash
cp node_modules/slidev-theme-wwt/public/* public/
```

**Verify:**

```bash
curl -sI http://localhost:3030/wwt-logo.png | head -1
# HTTP/1.1 200 OK  → served correctly
# HTTP/1.1 200 OK  with Content-Type: text/html  → Vite's SPA fallback
#                                                   served index.html instead
```

If you scaffold a new deck via `/wwt-talk-new` or `/wwt-talk-import`, add
this asset copy as a post-install step.

### `<v-clicks>`-native layouts render empty on load

**Symptom:** opening `agenda`, `timeline`, `stats`, `team`, or `process`
directly by URL (or on the very first load) shows an apparently-empty
slide — no bullets, no cards, nothing.

**Cause:** these layouts use `<v-clicks>` for reveals, and the initial
click index is 0 (no children visible yet).

**Workaround:** advance the click counter. Add `?clicks=999` to the URL
to reveal everything, or press `→` repeatedly. When reviewing content in
isolation (screenshot, MCP inspection), do this **before** concluding a
slide is broken. To remove the reveal itself, set `reveal: false` on the
slide, or `themeConfig: { clickReveal: false }` in the deck's first
frontmatter block, so everything renders on load.

### Slidev's Goto slide list stays on screen

**Symptom:** in `pnpm dev`, a vertical list of slide numbers and titles is
permanently pinned to the top-right of every slide.

**Cause:** it is Slidev's own Goto dialog (the `g` key), not a slide or
layout. Slidev 0.49 expects `fuse.search('')` to return nothing, but
fuse.js 7.3+ returns every slide, so the closed dialog keeps its list
rendered. Don't edit slides to "fix" it.

**Workaround:** the theme hides it in `styles/slidev-fixes.css`. On an older
install, run `pnpm update slidev-theme-wwt`. The picker still opens with `g`.

### `:global(.dark)` silently fails to compile

**Symptom:** a dark-mode color override written as
`:global(.dark) .foo { color: ...; }` inside a component's `<style scoped>`
block — or inside a Slidev per-slide style block in a consumer's
`slides.md` — never applies. No build error, no console warning; the rule
simply never appears in the served stylesheet.

**Cause:** unconfirmed root cause, confirmed symptom — verified by
inspecting `document.styleSheets` directly, not just by screenshot. A
screenshot can look "close enough" at a glance and still be measurably
wrong; this bug has fooled that check before.

**Workaround:** don't scope the override to the component or slide at all.
Add it to the deck's project-root `global-top.vue` instead, in a plain
_unscoped_ `<style>` block (no `scoped` attribute), as `.dark .foo { color:
...; }` — **with `!important`.** The `!important` is load-bearing, not
defensive: `.dark .foo` and the original rule's compiled
`.foo[data-v-hash]` selector are equal CSS specificity, so without it the
winner depends on stylesheet load order — verified to go the wrong way,
silently, more often than not.

## Custom styling

### Overriding a layout's internals from a slide `<style>` block

**Rule: use `:deep(...)`** for any selector that targets an element the
layout renders internally.

```vue
<style>
/* WRONG — compiles to `.wwt-quote__text[data-v-<slidehash>]`
   which never matches, and there's no error. */
.wwt-quote__text {
  font-size: 56px !important;
}

/* RIGHT */
:deep(.wwt-quote__text) {
  font-size: 56px !important;
}
</style>
```

Vue only stamps the slide's scoped-CSS hash onto the layout's **root
element**, not onto descendants. Plain selectors compile to a stamped
attribute selector that matches nothing. It fails silently — no console
error, no build warning, the override just doesn't apply.

### Building a custom component that fills a `default` slide

Use `flex: 1; min-height: 0` on the component's root — **not**
`height: 100%`:

```vue
<style scoped>
.my-diagram {
  flex: 1;
  min-height: 0;
}
</style>
```

`.wwt-default__content` is a column flexbox without its own
`min-height: 0`. A percentage-height child inherits that gap and can
render taller than the slide's fixed canvas, clipped silently by
`overflow: hidden`. The bottom of your diagram just disappears.

## Small gotchas

- **Angle brackets in HTML comments inside `<style>`/`<script>` blocks
  can break slide compilation.** A comment like `/* the outer <p> tag */`
  inside a `<style>` block will sometimes be misparsed as a stray tag and
  produce a confusing Vue compiler error. Avoid literal `<tag>`-shaped
  text inside such comments; write "the outer `p` tag" instead.
- **Use `presenterName:` on the cover slide, never `presenter:`.** Slidev
  reserves `presenter` as document-level headmatter (a boolean or `'dev'`
  / `'build'`) that toggles presenter mode and the `/presenter` route.
  Slide 1's frontmatter is that global headmatter block, so a string
  value there silently overwrites Slidev's own config — no error, no
  warning, and the presenter toolbar button just stops working. The
  `cover` layout reads `presenterName` specifically to avoid this
  collision.

- **Give title-less layouts a `title:` key.** `quote`, `image-full`, and
  any slide whose first heading is absent appear as `undefined` in Slidev's
  Goto picker (`g`) and slide overview. Add `title: <short label>` to the
  slide's frontmatter.

## When you author

- Ask the user for the talk's topic, audience, duration, and any content
  they've already written before drafting.
- Sketch the section outline (as a bullet list) and confirm before writing
  full slides — one bad section wastes far more time than one bad slide.
- Use the layout catalog above to pick appropriately for each idea. Don't
  force everything into `default`.
- When you write speaker notes (Slidev supports HTML comments as notes),
  keep them one paragraph max per slide.
- **A clean `pnpm build` does not mean the deck renders correctly.** All
  the known issues above (broken asset paths, non-matching scoped CSS,
  layout overflow, `<v-clicks>` empty-on-load) compile without error.
  After drafting slides with custom components or per-slide style
  overrides, visually verify in a running dev server — screenshot or
  browser-tool the actual rendered slide, don't rely on the build alone.

## When you edit

- Preserve existing frontmatter contracts — if a slide already uses
  `stats:`, don't switch it to `default` unless the user asks.
- Verify YAML indentation stays consistent across sibling slides.
- If Prettier is enabled in the deck's repo and `slides.md` is not in
  `.prettierignore`, warn the user before running `pnpm format`.
- After any change to a `<style>` block or custom-component sizing, re-
  verify visually — see the note above about clean builds not meaning
  correctness.
