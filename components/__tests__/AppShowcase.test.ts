import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import AppShowcase from "../AppShowcase.vue";
import { appShowcase } from "~/data/copy";

describe("AppShowcase", () => {
  it("renders desktop and mobile sources for the active screenshot", () => {
    const wrapper = mount(AppShowcase);
    const tabs = wrapper.findAll('[role="tab"]');
    expect(tabs).toHaveLength(appShowcase.slides.length);
    expect(tabs[0]?.attributes("aria-selected")).toBe("true");

    const source = wrapper.find("picture source");
    expect(source.attributes("media")).toBe("(max-width: 640px)");
    expect(source.attributes("srcset")).toBe(appShowcase.slides[0]?.mobileSrc);
    expect(source.attributes("width")).toBe(String(appShowcase.slides[0]?.mobileWidth));
    expect(source.attributes("height")).toBe(String(appShowcase.slides[0]?.mobileHeight));

    const img = wrapper.find("picture img");
    expect(img.attributes("src")).toBe(appShowcase.slides[0]?.src);
    expect(img.attributes("alt")).toBe(appShowcase.slides[0]?.alt);
    expect(img.attributes("width")).toBe(String(appShowcase.slides[0]?.width));
    expect(img.attributes("height")).toBe(String(appShowcase.slides[0]?.height));
    expect(wrapper.find("figcaption").text()).toBe(appShowcase.slides[0]?.caption);
  });

  it("switches both desktop and mobile screenshots when a tab is clicked", async () => {
    const wrapper = mount(AppShowcase);
    const tabs = wrapper.findAll('[role="tab"]');
    const target = appShowcase.slides[2];
    expect(target).toBeDefined();

    await tabs[2]?.trigger("click");
    expect(tabs[2]?.attributes("aria-selected")).toBe("true");
    expect(wrapper.find("picture source").attributes("srcset")).toBe(target?.mobileSrc);
    expect(wrapper.find("picture img").attributes("src")).toBe(target?.src);
    expect(wrapper.find("figcaption").text()).toBe(target?.caption);
  });
});
