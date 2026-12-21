---
description: Sync each slide's clicks frontmatter with the [click] cues in its speaker notes
---

# /wwt-talk-sync-clicks

You are syncing Slidev's `clicks:` frontmatter with the `[click]` cues in
each slide's speaker notes, so the click count always matches the script.

## Steps

1. **Locate `slides.md`** in the cwd (or ask the user).

2. **Read the full deck.**
   - **If Slidev's MCP server is attached**, prefer its structured
     read tools (e.g., a list-slides / get-slide tool) for slide indices,
     frontmatter, and notes.
   - Otherwise, `Read` the full `slides.md`.

3. **Count cues.** For each slide, find its speaker-notes comment block (the
   trailing `<!-- ... -->` at the end of the slide) and count the `[click]`
   cues inside it. Ignore `[click]` text outside the notes block.

4. **Build the table.** List every slide where `clicks:` is missing or
   differs from the cue count (a slide with zero cues and no `clicks:` is
   already in sync, so skip it):

   | Slide # | file:line | Title | Current `clicks:` | Cues | Proposed |
   | ------- | --------- | ----- | ----------------- | ---- | -------- |

   If a slide has `clicks:` set but zero cues, propose removing the key
   rather than setting `clicks: 0`, and call it out so the user can decide.

5. **Get explicit approval.** Show the table and the proposed changes, then
   ask the user to approve all, approve a subset, or cancel. Do NOT edit
   anything before they answer.

6. **Apply.** Edit frontmatter only: add or update the `clicks:` key (or
   remove it, where approved). Never edit speaker notes or slide content.
   If the Slidev MCP is attached, use its frontmatter-edit tool; otherwise
   use `Edit` on `slides.md`. Slides with no frontmatter block need a new
   one, which is the one structural change allowed.

7. **Report back.** Summarize: slides checked, slides changed, slides
   skipped (and why), and any slide where the cue count looked suspicious
   (e.g. a `[click]` inside a code block). Suggest `/wwt-slide-review` to
   re-verify.

Slidev's `clicks:` sets a slide's total clicks; the WWT reveal layouts take
their own click count from their items, so if `clicks:` is smaller than the
layout needs, reveals will finish early. Mention this if a proposed value is
lower than a reveal layout's item count.
