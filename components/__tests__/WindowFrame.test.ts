import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import WindowFrame from "../WindowFrame.vue";

describe("WindowFrame", () => {
  it("renders slotted content and marks the decorative titlebar hidden from screen readers", () => {
    const wrapper = mount(WindowFrame, {
      slots: {
        default: '<img src="/photos.webp" alt="Quark Photos" />',
      },
    });

    expect(wrapper.get(".titlebar").attributes("aria-hidden")).toBe("true");
    expect(wrapper.findAll(".dot")).toHaveLength(3);
    expect(wrapper.get("img").attributes("alt")).toBe("Quark Photos");
  });

  it("supports compact sizing, hover float, and an optional window title", () => {
    const wrapper = mount(WindowFrame, {
      props: {
        size: "compact",
        hoverFloat: true,
        title: "Photos",
      },
      slots: {
        default: "<span>Preview</span>",
      },
    });

    expect(wrapper.classes()).toContain("compact");
    expect(wrapper.classes()).toContain("hover-float");
    expect(wrapper.get(".title").text()).toBe("Photos");
  });
});
