<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
const { $frontmatter } = useSlideContext();
// `variant: quote` restyles the cards as pull quotes; `wide: true` trims the
// side padding so the cards use more of the slide.
const isQuote = $frontmatter?.variant === "quote";
const isWide = $frontmatter?.wide === true;

type Side = { title: string; points: string[] };
const left = ($frontmatter?.left ?? { title: "", points: [] }) as Side;
const right = ($frontmatter?.right ?? { title: "", points: [] }) as Side;
</script>

<template>
  <div
    :class="[
      'wwt-comparison slidev-layout',
      { 'wwt-comparison--quote': isQuote, 'wwt-comparison--wide': isWide },
    ]"
  >
    <GradientRule />
    <TopMonogram layout="comparison" />
    <h1 v-if="$frontmatter?.title">
      {{ $frontmatter.title }}
    </h1>
    <div class="wwt-comparison__grid">
      <div class="wwt-comparison__col">
        <section class="wwt-comparison__card">
          <header class="wwt-comparison__header">
            {{ left.title }}
          </header>
          <ul>
            <li v-for="p in left.points" :key="p">
              {{ p }}
            </li>
          </ul>
        </section>
        <div v-if="$slots.left" class="wwt-comparison__extra">
          <slot name="left" />
        </div>
      </div>
      <div class="wwt-comparison__col">
        <section class="wwt-comparison__card">
          <header class="wwt-comparison__header">
            {{ right.title }}
          </header>
          <ul>
            <li v-for="p in right.points" :key="p">
              {{ p }}
            </li>
          </ul>
        </section>
        <div v-if="$slots.right" class="wwt-comparison__extra">
          <slot name="right" />
        </div>
      </div>
    </div>
    <div v-if="$slots.default" class="wwt-comparison__footer">
      <slot />
    </div>
    <Footer />
  </div>
</template>

<style scoped>
.wwt-comparison {
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--wwt-bg-base);
  padding: 4.5rem 5rem 4rem;
}

.wwt-comparison__monogram {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
}

.wwt-comparison__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--wwt-space-8);
  margin-top: var(--wwt-space-6);
}

.wwt-comparison__col {
  display: flex;
  flex-direction: column;
  gap: var(--wwt-space-4);
}

.wwt-comparison__card {
  border: 1px solid var(--wwt-primary-lightest);
  border-radius: 12px;
  overflow: hidden;
}

.wwt-comparison__header {
  background: var(--wwt-primary-base);
  color: var(--wwt-ink-white);
  padding: var(--wwt-space-3) var(--wwt-space-4);
  font-weight: 600;
}

.wwt-comparison__card ul {
  padding: var(--wwt-space-4) var(--wwt-space-6);
  margin: 0;
}

.wwt-comparison__extra {
  color: var(--wwt-ink-muted);
  font-size: var(--wwt-text-caption);
}

.wwt-comparison__footer {
  margin-top: var(--wwt-space-6);
  color: var(--wwt-ink-muted);
  font-size: var(--wwt-text-caption);
}

.wwt-comparison--wide {
  padding-left: var(--wwt-space-12);
  padding-right: var(--wwt-space-12);
}

/* Quote variant: no filled header bar; each card is a pull quote with an
   accent rule, and the header becomes its attribution line below. */
.wwt-comparison--quote .wwt-comparison__card {
  display: flex;
  flex-direction: column-reverse;
  border: 0;
  border-left: 4px solid var(--wwt-primary-base);
  border-radius: 0;
  padding-left: var(--wwt-space-6);
}

.wwt-comparison--quote .wwt-comparison__header {
  background: none;
  color: var(--wwt-ink-muted);
  padding: var(--wwt-space-2) 0 0;
  font-size: var(--wwt-text-caption);
  font-weight: 600;
}

.wwt-comparison--quote .wwt-comparison__card ul {
  list-style: none;
  padding: 0;
  font-size: var(--wwt-text-h2);
  font-style: italic;
  line-height: 1.3;
}

/* Slot content is usually a <p>, and the global `.slidev-layout p` rule sets
   text-align: left on it — so centre the paragraphs themselves, not just the
   wrapper. */
.wwt-comparison--quote .wwt-comparison__footer,
.wwt-comparison--quote .wwt-comparison__footer :deep(p) {
  text-align: center;
}
</style>
