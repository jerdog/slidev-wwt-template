import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach } from "vitest";
import { frontmatter, themeConfig } from "../../test/mocks/slidev-client";
import { resolveFlag } from "../themeOptions";
import TopMonogram from "../TopMonogram.vue";
import Footer from "../Footer.vue";

describe("resolveFlag", () => {
  it("falls back to the layout default when nothing is set", () => {
    expect(resolveFlag(undefined, undefined, true)).toBe(true);
    expect(resolveFlag(undefined, undefined, false)).toBe(false);
  });

  it("uses the deck value over the layout default", () => {
    expect(resolveFlag(undefined, false, true)).toBe(false);
    expect(resolveFlag(undefined, true, false)).toBe(true);
  });

  it("lets the slide value beat the deck value", () => {
    expect(resolveFlag(true, false, false)).toBe(true);
    expect(resolveFlag(false, true, true)).toBe(false);
  });

  it("ignores non-boolean values instead of coercing them", () => {
    expect(resolveFlag("false", undefined, true)).toBe(true);
    expect(resolveFlag(null, 0, false)).toBe(false);
    expect(resolveFlag(undefined, "off", true)).toBe(true);
  });
});

describe("TopMonogram", () => {
  beforeEach(() => {
    frontmatter.value = {};
    themeConfig.value = {};
  });

  it("renders with both class names so existing overrides still match", () => {
    const wrapper = mount(TopMonogram, { props: { layout: "boxes" } });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(["wwt-monogram-mark", "wwt-boxes__monogram"]),
    );
  });

  it("is hidden by themeConfig.topLogo: false", () => {
    themeConfig.value = { topLogo: false };
    const wrapper = mount(TopMonogram, { props: { layout: "boxes" } });
    expect(wrapper.find(".wwt-monogram-mark").exists()).toBe(false);
  });

  it("is restored on one slide by topLogo: true", () => {
    themeConfig.value = { topLogo: false };
    frontmatter.value = { topLogo: true };
    const wrapper = mount(TopMonogram, { props: { layout: "boxes" } });
    expect(wrapper.find(".wwt-monogram-mark").exists()).toBe(true);
  });

  it("is hidden on one slide by topLogo: false", () => {
    frontmatter.value = { topLogo: false };
    const wrapper = mount(TopMonogram, { props: { layout: "boxes" } });
    expect(wrapper.find(".wwt-monogram-mark").exists()).toBe(false);
  });
});

describe("Footer", () => {
  const stubs = { DarkToggle: true };

  beforeEach(() => {
    frontmatter.value = {};
    themeConfig.value = {};
  });

  it("shows the title by default", () => {
    frontmatter.value = { title: "My talk" };
    const wrapper = mount(Footer, { global: { stubs } });
    expect(wrapper.find(".wwt-footer__title").text()).toBe("My talk");
  });

  it("hides the title with themeConfig.footerTitle: false", () => {
    themeConfig.value = { footerTitle: false };
    const wrapper = mount(Footer, { global: { stubs } });
    expect(wrapper.find(".wwt-footer__title").text()).toBe("");
  });

  it("hides the title on one slide with hideFooterTitle: true", () => {
    frontmatter.value = { title: "My talk", hideFooterTitle: true };
    const wrapper = mount(Footer, { global: { stubs } });
    expect(wrapper.find(".wwt-footer__title").text()).toBe("");
  });

  it("renders a source caption only when `source` is set", () => {
    expect(mount(Footer, { global: { stubs } }).find(".wwt-footer__source").exists()).toBe(false);
    frontmatter.value = { source: "Sonar, 2026" };
    const wrapper = mount(Footer, { global: { stubs } });
    expect(wrapper.find(".wwt-footer__source").text()).toBe("Sonar, 2026");
  });
});
