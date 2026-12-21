<script setup lang="ts">
defineProps<{
  title: string;
  detail?: string;
  /** Tighter header/body padding — set by the `boxes` layout's `compact: true`. */
  compact?: boolean;
}>();
</script>

<template>
  <article :class="['wwt-box-card', { 'wwt-box-card--compact': compact }]">
    <header class="wwt-box-card__header">
      {{ title }}
    </header>
    <p v-if="detail" class="wwt-box-card__body">
      {{ detail }}
    </p>
  </article>
</template>

<style scoped>
.wwt-box-card {
  border: 1px solid var(--wwt-primary-lightest);
  border-radius: 12px;
  overflow: hidden;
}

.wwt-box-card__header {
  background: var(--wwt-primary-base);
  color: var(--wwt-ink-white);
  padding: var(--wwt-space-3) var(--wwt-space-4);
  font-weight: 600;
}

.wwt-box-card--compact .wwt-box-card__header {
  padding: var(--wwt-space-2) var(--wwt-space-3);
}

.wwt-box-card--compact .wwt-box-card__body {
  padding: var(--wwt-space-2) var(--wwt-space-3);
}

.wwt-box-card__body {
  padding: var(--wwt-space-4);
  margin: 0;
  color: var(--wwt-ink-muted);
}
</style>
