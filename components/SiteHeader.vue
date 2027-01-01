<script setup lang="ts">
import { ref } from "vue";

import ThemeToggle from "./ThemeToggle.vue";
import { hero, masthead } from "~/data/copy";

const menuOpen = ref(false);

function toggleMenu(): void {
  menuOpen.value = !menuOpen.value;
}

function closeMenu(): void {
  menuOpen.value = false;
}
</script>

<template>
  <header class="masthead" @keydown.esc="closeMenu">
    <div class="bar">
      <a href="/" class="wordmark">
        <span class="mark-tile" aria-hidden="true">
          <img class="mark" :src="hero.logo.src" alt="" width="912" height="912" />
        </span>
        <span class="wordmark-text">{{ masthead.wordmark }}</span>
      </a>
      <nav id="site-nav" aria-label="Site" :class="{ open: menuOpen }">
        <a class="setup setup-menu" :href="masthead.setup.href" @click="closeMenu">
          {{ masthead.setup.label }}
        </a>
        <a v-for="link in masthead.links" :key="link.href" :href="link.href" @click="closeMenu">
          {{ link.label }}
        </a>
      </nav>
      <div class="end">
        <ThemeToggle />
        <a class="setup setup-bar" :href="masthead.setup.href">{{ masthead.setup.label }}</a>
        <a class="cta" :href="masthead.cta.href">{{ masthead.cta.label }}</a>
        <button
          type="button"
          class="menu-toggle"
          :aria-label="masthead.menuLabel"
          aria-controls="site-nav"
          :aria-expanded="menuOpen"
          @click="toggleMenu"
        >
          <span class="menu-icon" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>
  <!--
    Dims the page behind the open phone menu; tapping it closes the menu.
    Kept out of the tab order: the Menu button and Escape already close it.
    A sibling of the header, not a child: the header's backdrop-filter would
    otherwise trap this fixed layer inside the header's own box.
  -->
  <button
    v-if="menuOpen"
    type="button"
    class="scrim"
    tabindex="-1"
    :aria-label="masthead.closeMenuLabel"
    @click="closeMenu"
  ></button>
</template>

<style scoped>
.masthead {
  position: sticky;
  top: 0.75rem;
  z-index: 10;
  width: min(calc(100% - 2 * var(--gutter)), var(--content-width));
  margin: 0.75rem auto 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-canvas-veil);
  box-shadow: var(--shadow-pill);
  -webkit-backdrop-filter: saturate(1.5) blur(16px);
  backdrop-filter: saturate(1.5) blur(16px);
  box-sizing: border-box;
}

.bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2rem;
  width: 100%;
  height: var(--header-height);
  padding: 0 0.75rem 0 1rem;
  box-sizing: border-box;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 500;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
  text-decoration: none;
}

.mark-tile {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface);
  box-shadow: var(--shadow-tile);
  flex: none;
}

.mark {
  width: 1.35rem;
  height: auto;
}

/*
 * Trim the text box to cap height so flex centering lines the logo up with
 * the letters rather than with the font's taller line box.
 */
.wordmark-text {
  text-box: trim-both cap alphabetic;
}

nav {
  display: flex;
  gap: 1.5rem;
  margin-right: auto;
  font-size: var(--text-small);
}

nav a:not(.setup) {
  padding: 0.35rem 0.25rem;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--duration-fast) ease;
}

nav a:not(.setup):hover {
  color: var(--color-text-strong);
}

.end {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cta,
.setup {
  display: inline-flex;
  align-items: center;
  height: 2.75rem;
  padding: 0 1.2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-on-ink);
  font-size: var(--text-small);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: var(--shadow-tile);
  transition:
    background-color var(--duration-fast) ease,
    box-shadow var(--duration-float) var(--ease-float),
    transform var(--duration-float) var(--ease-float);
}

.setup {
  background: var(--accent-home);
}

/* The phone menu's copy of the setup button; the bar has its own above 700px. */
.setup-menu {
  display: none;
}

.cta:hover {
  background: var(--color-ink-hover);
}

.cta:hover,
.setup:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-card);
}

.cta:active,
.setup:active {
  transform: var(--press);
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  box-shadow: var(--shadow-tile);
  cursor: pointer;
}

.menu-icon,
.menu-icon::before {
  display: block;
  width: 0.95rem;
  height: 1.5px;
  background: var(--color-text-strong);
}

.menu-icon {
  position: relative;
  top: -0.15rem;
}

.menu-icon::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.35rem;
}

.scrim {
  display: none;
}

@media (max-width: 1100px) {
  .masthead {
    top: 0.5rem;
    margin-top: 0.5rem;
    border-radius: var(--radius-xl);
  }

  .bar {
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0 0.65rem 0 0.85rem;
  }

  .menu-toggle {
    display: flex;
  }

  nav {
    display: none;
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    margin: 0;
    padding: 0.5rem 1.15rem 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-card-hover);
    font-size: var(--text-body);
  }

  nav.open {
    display: flex;
  }

  .scrim {
    display: block;
    position: fixed;
    inset: 0;
    /* Just under the sticky header (z-index 10), over the page. */
    z-index: 9;
    width: 100%;
    padding: 0;
    border: none;
    background: var(--color-scrim);
    cursor: pointer;
  }

  nav a:not(.setup) {
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text-strong);
  }

  nav a:last-child {
    border-bottom: none;
  }
}

/* The bar has no room for a second button, so setup leads the menu instead. */
@media (max-width: 700px) {
  .setup-bar {
    display: none;
  }

  .setup-menu {
    display: flex;
    justify-content: center;
    margin: 0.5rem 0;
  }
}

/* Room for the wordmark, theme button, CTA, and menu on the narrowest phones. */
@media (max-width: 480px) {
  .masthead {
    width: calc(100% - 1rem);
  }

  .bar {
    gap: 0.35rem;
    padding: 0 0.45rem 0 0.55rem;
  }

  .wordmark {
    gap: 0.4rem;
    font-size: 1.2rem;
  }

  .mark-tile {
    width: 1.75rem;
    height: 1.75rem;
  }

  .mark {
    width: 1.15rem;
  }

  .end {
    gap: 0.3rem;
  }

  .cta {
    padding: 0 0.65rem;
    font-size: var(--text-micro);
  }
}

@media (max-width: 360px) {
  .wordmark {
    font-size: 1.1rem;
  }

  .cta {
    padding: 0 0.5rem;
    font-size: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cta:hover,
  .setup:hover {
    transform: none;
  }
}
</style>
