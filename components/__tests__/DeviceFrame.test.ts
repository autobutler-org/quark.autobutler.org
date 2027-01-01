import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import DeviceFrame from "../DeviceFrame.vue";

describe("DeviceFrame", () => {
  it("defaults to phone framing and renders its screen slot", () => {
    const wrapper = mount(DeviceFrame, {
      slots: {
        default: '<img src="/music-mobile.webp" alt="Quark Music on mobile" />',
      },
    });

    expect(wrapper.classes()).toContain("phone");
    expect(wrapper.get("img").attributes("alt")).toBe("Quark Music on mobile");
  });

  it("supports tablet variant, hover float, and bottom-cropped card mode", () => {
    const wrapper = mount(DeviceFrame, {
      props: {
        variant: "tablet",
        hoverFloat: true,
        cropBottom: true,
      },
      slots: {
        default: "<span>Tablet screen</span>",
      },
    });

    expect(wrapper.classes()).toContain("tablet");
    expect(wrapper.classes()).toContain("hover-float");
    expect(wrapper.classes()).toContain("crop-bottom");
  });
});
