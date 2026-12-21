---
description: Convert an existing slides.md to the WWT theme, mapping layouts and updating frontmatter
---

# /wwt-talk-retheme

You are converting an existing Slidev deck to use `slidev-theme-wwt`.
This is a two-pass job: **mechanical** (theme + layout swap) first,
**opinionated** (tone + structure suggestions) second, with the user
approving the plan before either pass writes to disk.

## Steps

1. **Locate the deck.** Default to `./slides.md`. If not there, ask where.

2. **Read the current deck.**
   - If Slidev's MCP is attached, use its list/get tools to enumerate
     slides with their layout + frontmatter.
   - Otherwise `Read` the full file.

   Note the current `theme:` (or absence), every layout in use, deck
   length, section structure, and code/media presence.

3. **Diff the layouts.** Build a mapping from every current layout to a
   WWT equivalent. Use this table as your starting point:

   | Current layout       | Map to               | Notes                                                                                                                 |
   | -------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------- |
   | `cover`              | `cover`              | Keep                                                                                                                  |
   | `intro`              | `cover` + `speaker`  | WWT has no `intro`; `cover` covers the title, `speaker` covers an about-me/bio section if the source has one          |
   | `default`            | `default`            | Keep                                                                                                                  |
   | `section`            | `section`            | Add `number` (string) if missing                                                                                      |
   | `two-cols`           | `two-cols`           | Keep; verify `::left::` / `::right::` slots present                                                                   |
   | `two-cols-header`    | `two-cols`           | Move header into a preceding `default` slide or into left col                                                         |
   | `quote`              | `quote`              | Keep; add `attribution` if missing                                                                                    |
   | `center`             | `default`            | WWT doesn't offer center-only; use `default`                                                                          |
   | `statement`          | `quote` (dark)       | Or `section` if the statement is a real break                                                                         |
   | `fact`               | `stats`              | Single big number → `stats`; qualitative punchline → `quote`                                                          |
   | `image-right`        | `image-feature`      | Set `side: right`                                                                                                     |
   | `image-left`         | `image-feature`      | Set `side: left`                                                                                                      |
   | `image`, `full`      | `image-full`         | Move any headline into `headline:` frontmatter                                                                        |
   | `end`                | `end` or `thank-you` | Keep `end` for a pure sign-off; map to `thank-you` if the source's closing slide has speaker socials or a slides link |
   | `iframe`, `iframe-*` | `demo`               | Set `src:` and `iframe: true`                                                                                         |
   | anything else        | (ask user)           | Propose the closest WWT layout and confirm before applying                                                            |

4. **Preview the change plan.** Present to the user, in chat, before
   editing anything:
   - Slides changing layout (before → after)
   - Slides needing new frontmatter keys (e.g., `number: "01"` for section)
   - Slides where content may need trimming or splitting to fit the new
     layout (e.g., a 12-bullet `default` slide that should become `agenda`
     or split across two slides)
   - **Padding warning, with the dense slides named.** WWT layouts pad
     `4.5rem 5rem 4rem`, which is tighter than many older themes. Dense
     card grids, multi-column lists, and long tables ported verbatim can
     run past the footer. Name each dense slide in the plan (by number
     and title) so the user can decide up front whether to trim, split,
     or accept it.
   - Anything unclear that you're punting to the user

5. **Get explicit approval** before applying changes. Steps 7 and 8
   (removing old packages and CSS) have their own approval gates and
   are not covered by this one.

6. **Apply the mechanical pass.**
   - Prefer Slidev's MCP tools if attached (they preserve parser edges).
   - Otherwise `Edit` the file:
     - Change document-level `theme:` to `wwt`
     - Update each slide's `layout:` per the approved mapping
     - Add required frontmatter keys with sensible defaults; when unclear,
       leave a `# TODO: fill in` YAML comment above the key

7. **Remove old-theme packages.** Changing `theme:` does not uninstall
   the old theme or what it pulled in, and leftovers cause real
   breakage: a stale `slidev-component-progress` once pulled
   `@slidev/client@0.48.9` into the root `node_modules`, which conflicted
   with the CLI's own `@slidev/client`.
   - Inspect `package.json` (dependencies and devDependencies) for:
     - the old theme's package (the previous `theme:` value, e.g.
       `slidev-theme-*` or `@scope/slidev-theme-*`)
     - add-ons the old theme pulled in (e.g. `slidev-component-*`)
     - a pinned `@slidev/client` that conflicts with the CLI's own
   - Show the user the list, each entry with a one-line reason, and get
     approval. Don't remove anything the deck's own slides or components
     import directly; flag it instead.
   - Remove the approved packages, then run the package manager's
     install (match the lockfile: `pnpm install`, `npm install`, or
     `yarn`).

8. **Strip old-theme CSS.** Old theme styling fights WWT's backgrounds
   and layouts. List the deck's `styles/`, `style.css`, `global-top.vue`,
   `global-bottom.vue`, and `setup/` files, then flag rules that fight
   WWT, such as:
   - rotated or skewed headings
   - `.glass-card` (and similar card-chrome) classes
   - forced light-on-dark text colours that make text invisible or
     low-contrast on WWT backgrounds
   - global overrides of `h1`/`h2`, `body`, or layout wrappers

   Propose removing (or trimming) each flagged rule or file, say why,
   and get approval before deleting. If a flagged class is still used by
   a slide, call that out rather than leaving the slide unstyled
   silently.

9. **Verify the mechanical pass.**
   - Every `layout:` value now maps to a WWT layout name
   - Document-level `theme: wwt` is set
   - No orphaned frontmatter keys from the old theme (e.g., stale
     `background:` on covers if the WWT `cover` layout handles that)
   - **Export to PNG and look at every slide.** Don't use `slidev build`
     as the check: it passes with visibly broken slides. Run
     `slidev export --format png --output <dir>`, then `Read` every PNG
     and inspect it. Look for:
     - body content dropped on layouts that have no body slot
     - `<v-clicks>` layouts rendering empty
     - content overflowing past the footer
     - invisible or low-contrast text

     Fix mechanical problems (with the user's approval where the fix
     touches content) and re-export. For known causes and workarounds, see
     the **Known issues** section of
     `plugin/skills/wwt-slidev-authoring/SKILL.md`.

10. **Run the opinionated pass.** Now invoke `/wwt-slide-review`'s checks
    inline: tone (four pillars), layout fit, structure (agenda/sections/end),
    accessibility (`imageAlt`, WCAG on custom colors), density (1 slide per
    60–90 seconds of talk time). Report findings grouped by severity but
    **do not apply them** without a second round of user approval — tone
    changes are personal and layout-fit calls are debatable.

## Not your job

- Don't rewrite slide content during the mechanical pass. Content edits
  belong to the opinionated pass, gated by user approval. Removing old
  packages and CSS (steps 7 and 8) is mechanical-pass work, but only
  after the user approves the specific list.
- Don't delete slides even if they look redundant. Ask first.
- Don't add a sign-off, agenda, or section breaks the source deck didn't
  have — those are suggestions for the opinionated pass, not mechanical
  changes.
