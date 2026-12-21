// Shared resolver for the boolean theme options that can be set deck-wide
// (headmatter `themeConfig:`) and overridden on a single slide (frontmatter).
//
//   ---
//   theme: wwt
//   themeConfig:
//     clickReveal: false     # deck-wide: no layout reveals on click
//   ---
//
//   ---
//   layout: stats
//   reveal: true             # this slide opts back in
//   ---
//
// Precedence is slide > deck > the layout's own default. Only real booleans
// count: an unset key, `null`, or a stray string like "false" falls through
// to the next level instead of being coerced.
//
// Plain TypeScript (not a .vue SFC) so it is unit-testable without mounting
// a component, the same pattern as socialPlatforms.ts.

export function resolveFlag(
  slideValue: unknown,
  deckValue: unknown,
  layoutDefault: boolean,
): boolean {
  if (typeof slideValue === "boolean") return slideValue;
  if (typeof deckValue === "boolean") return deckValue;
  return layoutDefault;
}

/** A section title longer than this many characters is treated as a sentence
 * and gets the smaller `statement` size automatically. */
export const STATEMENT_TITLE_LENGTH = 40;

/** A process with at least this many steps switches to the rows layout. */
export const PROCESS_ROWS_MIN_STEPS = 6;
