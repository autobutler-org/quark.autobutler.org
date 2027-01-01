import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import ThemeToggle from "../ThemeToggle.vue";
import { masthead } from "~/data/copy";
import { THEME_STORAGE_KEY } from "~/utils/theme";

describe("ThemeToggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it("defaults to system theme with all three choices available", () => {
    const wrapper = mount(ThemeToggle);
    const buttons = wrapper.findAll(".segmented button");
    expect(buttons).toHaveLength(3);
    expect(buttons.map((b) => b.attributes("aria-label"))).toEqual([
      masthead.themeToggle.light,
      masthead.themeToggle.system,
      masthead.themeToggle.dark,
    ]);
    expect(buttons[1]?.attributes("aria-pressed")).toBe("true");
  });

  it("switches between light, dark, and system and persists the choice", async () => {
    const wrapper = mount(ThemeToggle);
    const [lightBtn, systemBtn, darkBtn] = wrapper.findAll(".segmented button");

    await darkBtn?.trigger("click");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(darkBtn?.attributes("aria-pressed")).toBe("true");

    await lightBtn?.trigger("click");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(lightBtn?.attributes("aria-pressed")).toBe("true");

    await systemBtn?.trigger("click");
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(systemBtn?.attributes("aria-pressed")).toBe("true");
  });

  it("restores a saved theme on mount and cycles on the compact button", async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    const wrapper = mount(ThemeToggle);
    await wrapper.vm.$nextTick();

    const compact = wrapper.get("button.compact-toggle");
    expect(compact.attributes("title")).toBe(masthead.themeToggle.dark);

    await compact.trigger("click");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(compact.attributes("title")).toBe(masthead.themeToggle.light);
  });
});
