<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { useThemeOptions } from "../components/useThemeOptions";
import { resolveFlag, PROCESS_ROWS_MIN_STEPS } from "../components/themeOptions";
const { $frontmatter } = useSlideContext();

type Step = { title: string; detail?: string };
const steps = ($frontmatter?.steps ?? []) as Step[];
const reveal = useThemeOptions().reveal(true);
// `rows: true|false` forces the layout; otherwise 6+ steps switch to rows
// automatically (a single row of 6+ columns runs off the slide).
const rows = resolveFlag($frontmatter?.rows, undefined, steps.length >= PROCESS_ROWS_MIN_STEPS);
</script>

<template>
  <div :class="['wwt-process slidev-layout', { 'wwt-process--rows': rows }]">
    <GradientRule />
    <TopMonogram layout="process" />
    <h1 v-if="$frontmatter?.title">
      {{ $frontmatter.title }}
    </h1>
    <ol v-auto-animate class="wwt-process__steps">
      <v-clicks v-if="reveal">
        <li v-for="(step, i) in steps" :key="i" class="wwt-process__step">
          <div class="wwt-process__number">
            {{ String(i + 1).padStart(2, "0") }}
          </div>
          <div class="wwt-process__title">
            {{ step.title }}
          </div>
          <p v-if="step.detail" class="wwt-process__detail">
            {{ step.detail }}
          </p>
        </li>
      </v-clicks>
      <template v-else>
        <li v-for="(step, i) in steps" :key="i" class="wwt-process__step">
          <div class="wwt-process__number">
            {{ String(i + 1).padStart(2, "0") }}
          </div>
          <div class="wwt-process__title">
            {{ step.title }}
          </div>
          <p v-if="step.detail" class="wwt-process__detail">
            {{ step.detail }}
          </p>
        </li>
      </template>
    </ol>
    <Footer />
  </div>
</template>

<style scoped>
.wwt-process {
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--wwt-bg-base);
  padding: 4.5rem 5rem 4rem;
}

.wwt-process__monogram {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
}

.wwt-process__steps {
  list-style: none;
  padding: 0;
  margin: var(--wwt-space-8) 0 0;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: var(--wwt-space-6);
}

.wwt-process__step {
  display: flex;
  flex-direction: column;
  gap: var(--wwt-space-3);
  padding: var(--wwt-space-6);
  border-top: 4px solid var(--wwt-primary-base);
  background: var(--wwt-bg-base);
}

/* Rows variant: one full-width row per step (number | title | detail). Used
   for long step text and automatically from 6 steps up. */
.wwt-process--rows .wwt-process__steps {
  grid-auto-flow: row;
  grid-auto-columns: auto;
  grid-template-columns: 1fr;
  gap: var(--wwt-space-2);
  margin-top: var(--wwt-space-6);
}

.wwt-process--rows .wwt-process__step {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr) minmax(0, 2fr);
  align-items: baseline;
  column-gap: var(--wwt-space-4);
  padding: var(--wwt-space-2) var(--wwt-space-4);
  margin: 0;
  border-top-width: 2px;
}

.wwt-process--rows .wwt-process__number {
  font-size: var(--wwt-text-h2);
}

.wwt-process--rows .wwt-process__title,
.wwt-process--rows .wwt-process__detail {
  font-size: var(--wwt-text-body);
}

.wwt-process__number {
  font-size: 48px;
  font-weight: 300;
  color: var(--wwt-primary-base);
  line-height: 1;
}

.wwt-process__title {
  font-size: var(--wwt-text-h2);
  font-weight: 600;
}

.wwt-process__detail {
  font-size: var(--wwt-text-caption);
  color: var(--wwt-ink-muted);
  margin: 0;
}
</style>
