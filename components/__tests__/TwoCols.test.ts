import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import TwoCols from "../../layouts/two-cols.vue";

const stubs = { GradientRule: true, Footer: true };

describe("two-cols layout", () => {
  it("renders the default slot as the left column when no left slot is given", () => {
    const wrapper = mount(TwoCols, {
      global: { stubs },
      slots: { default: "<p>implicit</p>", right: "<p>right</p>" },
    });
    const cols = wrapper.findAll(".wwt-two-cols__col");
    expect(cols[0].text()).toBe("implicit");
    expect(cols[1].text()).toBe("right");
  });

  it("prefers the left slot over the default slot", () => {
    const wrapper = mount(TwoCols, {
      global: { stubs },
      slots: { default: "<p>implicit</p>", left: "<p>explicit</p>", right: "<p>right</p>" },
    });
    const cols = wrapper.findAll(".wwt-two-cols__col");
    expect(cols[0].text()).toBe("explicit");
  });
});
