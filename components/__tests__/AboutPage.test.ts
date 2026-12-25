import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import AboutPage from "../AboutPage.vue";
import { about, features, footer, howItWorks, masthead, repoUrl, signup } from "~/data/copy";

const mountPage = () => mount(AboutPage);
const texts = (selector: string): string[] =>
  mountPage()
    .findAll(selector)
    .map((node) => node.text());
const hrefs = (): (string | undefined)[] =>
  mountPage()
    .findAll("a")
    .map((anchor) => anchor.attributes("href"));

describe("AboutPage", () => {
  it("opens with one H1 and the definition of Quark", () => {
    expect(texts("h1")).toEqual(["About Quark"]);
    expect(texts("header p")[0]).toBe(about.definition);
    expect(about.definition).toMatch(/^Quark is .+ on hardware you own, for households /);
  });

  it("has the seven sections a reader or an assistant looks for, in order", () => {
    expect(texts("h2")).toEqual([
      "What Quark does",
      "What makes Quark different",
      "Who uses Quark",
      "The team behind Quark",
      "How Quark works",
      "Key facts",
      "Frequently asked questions",
    ]);
  });

  it("describes features with the landing page's own text", () => {
    const text = mountPage().text();
    for (const { name } of about.does.items) {
      const feature = features.items.find((item) => item.name === name);
      expect(text).toContain(feature?.body);
    }
  });

  it("lists the key facts as terms and values", () => {
    expect(texts("dt")).toEqual(about.facts.rows.map((row) => row.label));
    expect(texts("dd")).toEqual(about.facts.rows.map((row) => row.value));
  });

  it("repeats the setup steps and the launch timing already on the site", () => {
    const text = mountPage().text();
    for (const step of howItWorks.steps) {
      expect(text).toContain(step.body);
    }
    expect(text).toContain(signup.intro);
    expect(text).toContain(signup.launch.badge);
  });

  it("asks its FAQ entries as questions", () => {
    for (const { name } of about.faq.items) {
      expect(name).toMatch(/\?$/);
      expect(texts("h3")).toContain(name);
    }
  });

  it("points at the company page, the source, support and the signup page", () => {
    expect(hrefs()).toEqual(
      expect.arrayContaining([
        "https://autobutler.org/about",
        repoUrl,
        "/docs",
        "/support",
        "/signup",
        "/docs/help/if-autobutler-disappears",
        "mailto:support@autobutler.org",
      ])
    );
  });

  it("states no price and names no other cloud service", () => {
    const text = mountPage().text();
    expect(text).not.toMatch(/[$€£]\s?\d/);
    expect(text).not.toMatch(/Google|iCloud|Apple|Dropbox|Microsoft|Synology|OneDrive/i);
  });

  it("is linked from the header and the footer", () => {
    for (const links of [masthead.links, footer.links]) {
      expect(links.map((link) => link.href)).toContain("/about");
    }
  });
});
