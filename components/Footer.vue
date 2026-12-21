<script setup lang="ts">
import { computed } from "vue";
import { useNav, useSlideContext } from "@slidev/client";
import { resolveFlag } from "./themeOptions";
import { useThemeOptions } from "./useThemeOptions";

const { currentSlideNo, total } = useNav();
const { $frontmatter } = useSlideContext();
const { deck } = useThemeOptions();

// Title shown unless `themeConfig.footerTitle: false` (deck) or
// `hideFooterTitle: true` (slide; `false` re-shows it on a slide when the
// deck hides it). The span stays, empty, when hidden: it is the flex spacer
// that keeps the dark toggle and page number right-aligned.
const showTitle = computed(() => {
  const slide = $frontmatter?.hideFooterTitle;
  return resolveFlag(typeof slide === "boolean" ? !slide : undefined, deck("footerTitle"), true);
});

const source = computed(() => {
  const s = $frontmatter?.source;
  return typeof s === "string" && s.trim() ? s : "";
});
</script>

<template>
  <p v-if="source" class="wwt-footer__source">
    {{ source }}
  </p>
  <footer class="wwt-footer">
    <div class="wwt-monogram-mark wwt-footer__monogram" role="img" aria-label="WWT" />
    <span class="wwt-footer__title">{{
      showTitle ? ($frontmatter?.title ?? "World Wide Technology") : ""
    }}</span>
    <DarkToggle />
    <span class="wwt-footer__page">{{ currentSlideNo }} / {{ total }}</span>
  </footer>
</template>

<style scoped>
.wwt-footer {
  position: absolute;
  bottom: 1.25rem;
  left: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: var(--wwt-space-3);
  font-size: var(--wwt-text-caption);
  color: var(--wwt-ink-muted);
}

/* Per-slide `source:` citation: a muted caption sitting just above the
   footer row, aligned with the layouts' 5rem content padding. */
.wwt-footer__source {
  position: absolute;
  bottom: 3.5rem;
  left: 5rem;
  right: 5rem;
  margin: 0;
  font-size: var(--wwt-text-caption);
  line-height: 1.3;
  color: var(--wwt-ink-muted);
}

.wwt-footer__monogram {
  width: 24px;
  height: 24px;
}

.wwt-footer__title {
  flex: 1;
}

.wwt-footer__page {
  font-variant-numeric: tabular-nums;
}
</style>
