<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";
import { resolveFlag, STATEMENT_TITLE_LENGTH } from "../components/themeOptions";
const { $frontmatter } = useSlideContext();

const title = computed(() => String($frontmatter?.title ?? "Section title"));
// `statement: true|false` forces the smaller sentence-sized title; unset, a
// title longer than ~40 characters switches to it automatically.
const statement = computed(() =>
  resolveFlag($frontmatter?.statement, undefined, title.value.length > STATEMENT_TITLE_LENGTH),
);
</script>

<template>
  <div class="wwt-section slidev-layout">
    <GraphicDevice variant="dark" />
    <div class="wwt-section__body">
      <SectionNumber v-if="$frontmatter?.number" :n="$frontmatter.number" />
      <h1 :class="['wwt-section__title', { 'wwt-section__title--statement': statement }]">
        {{ title }}
      </h1>
    </div>
  </div>
</template>

<style scoped>
.wwt-section {
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--wwt-accent7-base);
  color: var(--wwt-ink-white);
  padding: 5rem;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.wwt-section__body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--wwt-space-4);
  max-width: 75%;
}

.wwt-section__title {
  font-size: var(--wwt-text-section);
  font-weight: 300;
  color: var(--wwt-ink-white);
  line-height: 1;
  letter-spacing: -0.02em;
  margin: 0;
}

.wwt-section__title--statement {
  font-size: var(--wwt-text-statement);
  line-height: 1.1;
}
</style>
