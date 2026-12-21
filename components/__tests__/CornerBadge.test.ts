import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach } from "vitest";
import { frontmatter } from "../../test/mocks/slidev-client";
import CornerBadge from "../CornerBadge.vue";

describe("CornerBadge", () => {
  beforeEach(() => {
    frontmatter.value = {};
  });

  it("renders when hideBadge is unset", () => {
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png" } });
    expect(wrapper.find("img").exists()).toBe(true);
    expect(wrapper.find("img").attributes("src")).toBe("/badge.png");
  });

  it("renders when hideBadge is explicitly false", () => {
    frontmatter.value = { hideBadge: false };
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png" } });
    expect(wrapper.find("img").exists()).toBe(true);
  });

  it("does not render when hideBadge: true", () => {
    frontmatter.value = { hideBadge: true };
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png" } });
    expect(wrapper.find("img").exists()).toBe(false);
  });

  it("defaults to an 8-degree left tilt", () => {
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png" } });
    expect(wrapper.find("img").attributes("style")).toContain("rotate(-8deg)");
  });

  it("accepts a custom rotation", () => {
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png", rotate: 4 } });
    expect(wrapper.find("img").attributes("style")).toContain("rotate(4deg)");
  });

  it("hides itself when the image fails to load, so it stops re-requesting", async () => {
    const wrapper = mount(CornerBadge, { props: { src: "/missing.png" } });
    await wrapper.find("img").trigger("error");
    expect(wrapper.find("img").exists()).toBe(false);
  });

  it("tries again when src changes after a failure", async () => {
    const wrapper = mount(CornerBadge, { props: { src: "/missing.png" } });
    await wrapper.find("img").trigger("error");
    await wrapper.setProps({ src: "/present.png" });
    expect(wrapper.find("img").attributes("src")).toBe("/present.png");
  });

  it("is marked decorative for assistive tech", () => {
    const wrapper = mount(CornerBadge, { props: { src: "/badge.png" } });
    expect(wrapper.attributes("aria-hidden")).toBe("true");
    expect(wrapper.find("img").attributes("alt")).toBe("");
  });
});
