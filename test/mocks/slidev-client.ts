// Test-only stand-in for `@slidev/client`, aliased in vitest.config.ts.
//
// `@slidev/client` only exists inside a running Slidev app (see env.d.ts's
// module shim) — it isn't a real dependency of this package, so Vite's own
// import-analysis has nothing on disk to resolve at test time and fails
// before vitest's `vi.mock()` factory interception ever gets a chance
// (confirmed: this fails the same way regardless of any per-test vi.mock).
// Aliasing the bare specifier to this real file is what fixes it.
//
// Individual tests import `frontmatter` directly to control what
// useNav().currentSlideRoute.value.meta.slide.frontmatter resolves to.
import { ref, computed, type Ref } from "vue";

export const frontmatter: Ref<Record<string, unknown>> = ref({});

// Stand-in for the deck headmatter's `themeConfig:` block, which Slidev
// exposes as `$slidev.themeConfigs` (verified against @slidev/client 0.49.x:
// setup/root.ts provides `themeConfigs: computed(() => configs.themeConfig)`
// on the injected context, and useSlideContext() returns that context as
// `$slidev`). Tests set `themeConfig.value` to control it.
export const themeConfig: Ref<Record<string, unknown>> = ref({});

export function useSlideContext() {
  return {
    get $frontmatter() {
      return frontmatter.value;
    },
    $slidev: {
      get themeConfigs() {
        return themeConfig.value;
      },
    },
  };
}

export function useNav() {
  return {
    currentSlideNo: computed(() => 1),
    total: computed(() => 1),
    currentSlideRoute: computed(() => ({
      meta: { slide: { frontmatter: frontmatter.value } },
    })),
  };
}
