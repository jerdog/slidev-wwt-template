<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";
import { useThemeOptions } from "../components/useThemeOptions";
const { $frontmatter } = useSlideContext();

type BoxItem = { title: string; detail?: string };
const boxes = computed<BoxItem[]>(() => ($frontmatter?.boxes ?? []) as BoxItem[]);
// Boxes is the one list layout that does NOT reveal on click by default.
const reveal = useThemeOptions().reveal(false);
const compact = computed<boolean>(() => $frontmatter?.compact === true);

// Column count: `columns: N` if set, else 1/2/2 for 1/2/4 boxes (a 2x2 gives
// four cards more height than a 4-across row) and 3 for everything else.
const cols = computed<number>(() => {
  const n = Number($frontmatter?.columns);
  if (Number.isInteger(n) && n >= 1 && n <= 6) return n;
  const count = boxes.value.length;
  return count === 1 ? 1 : count === 2 || count === 4 ? 2 : 3;
});

// A partly filled last row (5 boxes at 3 columns, 7 at 4, ...) is centred by
// laying the grid on 2x as many tracks, giving every card `span 2`, and
// starting the last row's first card at an offset. A full last row needs none
// of this, so those grids keep plain `cols` tracks.
const leftover = computed(() => boxes.value.length % cols.value);
const centered = computed(() => leftover.value > 0 && boxes.value.length > 1);
const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${centered.value ? cols.value * 2 : cols.value}, 1fr)`,
}));
function cardStyle(i: number) {
  if (!centered.value) return undefined;
  const firstOfLastRow = boxes.value.length - leftover.value;
  return i === firstOfLastRow
    ? { gridColumn: `${cols.value - leftover.value + 1} / span 2` }
    : undefined;
}
</script>

<template>
  <div class="wwt-boxes slidev-layout">
    <GradientRule />
    <TopMonogram layout="boxes" />
    <h1 v-if="$frontmatter?.title">
      {{ $frontmatter.title }}
    </h1>
    <div
      v-auto-animate
      :class="['wwt-boxes__grid', { 'wwt-boxes__grid--centered': centered }]"
      :style="gridStyle"
      :data-count="boxes.length"
    >
      <v-clicks v-if="reveal">
        <BoxCard
          v-for="(b, i) in boxes"
          :key="i"
          :title="b.title"
          :detail="b.detail"
          :compact="compact"
          :style="cardStyle(i)"
        />
      </v-clicks>
      <template v-else>
        <BoxCard
          v-for="(b, i) in boxes"
          :key="i"
          :title="b.title"
          :detail="b.detail"
          :compact="compact"
          :style="cardStyle(i)"
        />
      </template>
    </div>
    <div v-if="$slots.default" class="wwt-boxes__footer">
      <slot />
    </div>
    <Footer />
  </div>
</template>

<style scoped>
.wwt-boxes {
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--wwt-bg-base);
  padding: 4.5rem 5rem 4rem;
}

.wwt-boxes__monogram {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
}

.wwt-boxes__grid {
  display: grid;
  /* Track count comes from the inline style (see the script): `columns`,
     or the 1/2/3-column default for the box count. */
  grid-template-columns: repeat(3, 1fr);
  gap: var(--wwt-space-6);
  margin-top: var(--wwt-space-6);
}

/* Centred last row: every card spans two of the doubled tracks. */
.wwt-boxes__grid--centered > :deep(*) {
  grid-column: span 2;
}

.wwt-boxes__footer {
  margin-top: var(--wwt-space-6);
  color: var(--wwt-ink-muted);
  font-size: var(--wwt-text-caption);
}
</style>
