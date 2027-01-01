import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import SiteHeader from "../SiteHeader.vue";
import { masthead } from "~/data/copy";

describe("SiteHeader", () => {
  it("shows the Quark wordmark", () => {
    const wrapper = mount(SiteHeader);
    expect(wrapper.get(".wordmark").text()).toBe(masthead.wordmark);
  });

  it("links the wordmark back to the homepage", () => {
    const wrapper = mount(SiteHeader);
    expect(wrapper.get(".wordmark").attributes("href")).toBe("/");
  });

  it("renders every masthead link, including Docs", () => {
    const wrapper = mount(SiteHeader);
    const hrefs = wrapper.findAll("a").map((anchor) => anchor.attributes("href"));
    for (const link of masthead.links) {
      expect(hrefs).toContain(link.href);
    }
    expect(hrefs).toContain("/docs");
  });

  it("keeps sign-up as its own button, outside the collapsible nav", () => {
    const wrapper = mount(SiteHeader);
    const navHrefs = wrapper
      .get("nav")
      .findAll("a")
      .map((anchor) => anchor.attributes("href"));
    expect(navHrefs).not.toContain(masthead.cta.href);
    const cta = wrapper.findAll("a").find((anchor) => anchor.attributes("href") === "/signup");
    expect(cta?.text()).toBe(masthead.cta.label);
  });

  it("offers first-time setup in the bar and in the phone menu", () => {
    const wrapper = mount(SiteHeader);
    const setupLinks = wrapper
      .findAll("a")
      .filter((anchor) => anchor.text() === "Setting Up First Time");
    expect(setupLinks.map((anchor) => anchor.attributes("href"))).toEqual([
      "/docs/start/getting-started",
      "/docs/start/getting-started",
    ]);
    expect(wrapper.get("nav").text()).toContain("Setting Up First Time");
  });

  it("starts with the mobile menu collapsed", () => {
    const wrapper = mount(SiteHeader);
    expect(wrapper.get("button.menu-toggle").attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("nav").classes()).not.toContain("open");
  });

  it("opens the menu when the hamburger button is clicked", async () => {
    const wrapper = mount(SiteHeader);
    await wrapper.get("button.menu-toggle").trigger("click");
    expect(wrapper.get("button.menu-toggle").attributes("aria-expanded")).toBe("true");
    expect(wrapper.get("nav").classes()).toContain("open");
  });

  it("closes the menu when the hamburger button is clicked again", async () => {
    const wrapper = mount(SiteHeader);
    const button = wrapper.get("button.menu-toggle");
    await button.trigger("click");
    await button.trigger("click");
    expect(button.attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("nav").classes()).not.toContain("open");
  });

  it("closes the menu when a nav link is clicked", async () => {
    const wrapper = mount(SiteHeader);
    await wrapper.get("button.menu-toggle").trigger("click");
    const link = wrapper.get("nav a");
    // Cancel jsdom's navigation, which it doesn't implement and logs noisily.
    link.element.addEventListener("click", (event) => event.preventDefault());
    await link.trigger("click");
    expect(wrapper.get("button.menu-toggle").attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("nav").classes()).not.toContain("open");
  });

  it("shows no backdrop while the menu is closed", () => {
    const wrapper = mount(SiteHeader);
    expect(wrapper.find("button.scrim").exists()).toBe(false);
  });

  it("dims the page behind the open menu, and tapping the backdrop closes it", async () => {
    const wrapper = mount(SiteHeader);
    await wrapper.get("button.menu-toggle").trigger("click");
    const scrim = wrapper.get("button.scrim");
    expect(scrim.attributes("aria-label")).toBe(masthead.closeMenuLabel);
    expect(scrim.attributes("tabindex")).toBe("-1");
    await scrim.trigger("click");
    expect(wrapper.get("button.menu-toggle").attributes("aria-expanded")).toBe("false");
    expect(wrapper.find("button.scrim").exists()).toBe(false);
  });

  it("closes the menu with the Escape key", async () => {
    const wrapper = mount(SiteHeader);
    const button = wrapper.get("button.menu-toggle");
    await button.trigger("click");
    await button.trigger("keydown", { key: "Escape" });
    expect(button.attributes("aria-expanded")).toBe("false");
  });
});
