<script setup lang="ts">
defineProps<{
  value: string;
  label: string;
  caption?: string;
}>();
</script>

<template>
  <article class="wwt-stat">
    <div class="wwt-stat__value">
      {{ value }}
    </div>
    <div class="wwt-stat__label">
      {{ label }}
    </div>
    <p v-if="caption" class="wwt-stat__caption">
      {{ caption }}
    </p>
  </article>
</template>

<style scoped>
.wwt-stat {
  display: flex;
  flex-direction: column;
  gap: var(--wwt-space-2);
  /* `min-width: 0` is load-bearing, not defensive (see the same fix in
     styles/layout.css): a 1fr grid track defaults to `minmax(auto, 1fr)`,
     and the `auto` floor is the item's min-content width. A long numeral
     has no natural break point, so without this its own width inflates
     the column — and the whole grid — past the slide edge instead of
     wrapping inside the space it was given. `overflow-wrap: anywhere`
     covers the case where nothing forced it to wrap at all (e.g. "10,000+"
     has no space or hyphen to break at). */
  min-width: 0;
  overflow-wrap: anywhere;
  /* Size container for the value below: `cqi` units resolve against this
     card's own inline size, so the numeral scales to whatever column the
     grid gave it (1 stat or 4) instead of per-count font-size overrides.
     Inline-size containment also stops a long value inflating the track. */
  container-type: inline-size;
}

.wwt-stat__value {
  /* ~24% of the card width, capped at the original 96px (1-2 stats) and
     floored so a very narrow column stays legible. nowrap keeps a single
     word like "Seconds" from breaking mid-word at the size cqi picks. */
  font-size: clamp(28px, 24cqi, 96px);
  white-space: nowrap;
  font-weight: 300;
  color: var(--wwt-primary-base);
  line-height: 1;
  letter-spacing: -0.02em;
}

.wwt-stat__label {
  font-size: var(--wwt-text-h2);
  font-weight: 600;
  color: var(--wwt-ink-base);
}

.wwt-stat__caption {
  font-size: var(--wwt-text-caption);
  color: var(--wwt-ink-muted);
  margin: 0;
}
</style>
