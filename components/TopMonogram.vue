<script setup lang="ts">
// The top-left WWT monogram every light layout draws. `layout` is the
// layout's class stem, so the element keeps BOTH `wwt-monogram-mark` and
// `wwt-<layout>__monogram` — existing deck CSS that targets either still
// matches, and the layout's scoped positioning rule still applies to this
// component's root element.
//
// Hidden deck-wide by headmatter `themeConfig: { topLogo: false }`; a slide
// overrides with `topLogo: true | false`.
import { useThemeOptions } from "./useThemeOptions";

defineProps<{ layout: string }>();

const { flag } = useThemeOptions();
const show = flag("topLogo", "topLogo", true);
</script>

<template>
  <div
    v-if="show"
    :class="['wwt-monogram-mark', `wwt-${layout}__monogram`]"
    role="img"
    aria-label="WWT"
  />
</template>
