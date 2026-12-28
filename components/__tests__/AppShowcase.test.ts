import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import AppShowcase from "../AppShowcase.vue";
import { appShowcase } from "~/data/copy";

describe("AppShowcase", () => {
  it("renders a tab for every product screenshot and shows the first by default", () => {
    const wrapper = mount(AppShowcase);
    const tabs = wrapper.findAll('[role="tab"]');
    expect(tabs).toHaveLength(appShowcase.slides.length);
    expect(tabs[0]?.attributes("aria-selected")).toBe("true");

    const img = wrapper.find("img");
    expect(img.attributes("src")).toBe(appShowcase.slides[0]?.src);
    expect(img.attributes("alt")).toBe(appShowcase.slides[0]?.alt);
    expect(img.attributes("width")).toBe(String(appShowcase.slides[0]?.width));
    expect(img.attributes("height")).toBe(String(appShowcase.slides[0]?.height));
    expect(wrapper.find("figcaption").text()).toBe(appShowcase.slides[0]?.caption);
  });

  it("switches the displayed screenshot and caption when a tab is clicked", async () => {
    const wrapper = mount(AppShowcase);
    const tabs = wrapper.findAll('[role="tab"]');
    const target = appShowcase.slides[2];
    expect(target).toBeDefined();

    await tabs[2]?.trigger("click");
    expect(tabs[2]?.attributes("aria-selected")).toBe("true");
    expect(wrapper.find("img").attributes("src")).toBe(target?.src);
    expect(wrapper.find("figcaption").text()).toBe(target?.caption);
  });
});
