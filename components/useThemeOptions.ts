// Vue glue for themeOptions.ts: reads the deck-level `themeConfig` and the
// current slide's frontmatter and exposes reactive, resolved flags.
//
// Deck-level options come from `$slidev.themeConfigs` — the headmatter
// `themeConfig:` block, exposed by useSlideContext() in @slidev/client 0.49+
// (the version floor this theme supports).
import { computed, type ComputedRef } from "vue";
import { useSlideContext } from "@slidev/client";
import { resolveFlag } from "./themeOptions";

export function useThemeOptions() {
  const { $frontmatter, $slidev } = useSlideContext();
  const deck = (key: string): unknown =>
    ($slidev?.themeConfigs as Record<string, unknown> | undefined)?.[key];

  /** Slide key beats `themeConfig[deckKey]`, which beats `layoutDefault`. */
  function flag(slideKey: string, deckKey: string, layoutDefault: boolean): ComputedRef<boolean> {
    return computed(() => resolveFlag($frontmatter?.[slideKey], deck(deckKey), layoutDefault));
  }

  /** Click reveal for the list layouts. */
  function reveal(layoutDefault = true) {
    return flag("reveal", "clickReveal", layoutDefault);
  }

  return { deck, flag, reveal };
}
