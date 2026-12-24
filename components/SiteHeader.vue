<script setup lang="ts">
import { ref } from "vue";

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
        <img class="mark" :src="hero.logo.src" alt="" width="912" height="912" />
        <span class="wordmark-text">{{ masthead.wordmark }}</span>
      </a>
      <nav id="site-nav" aria-label="Site" :class="{ open: menuOpen }">
        <a v-for="link in masthead.links" :key="link.href" :href="link.href" @click="closeMenu">
          {{ link.label }}
        </a>
      </nav>
      <div class="end">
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
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-canvas-veil);
  -webkit-backdrop-filter: saturate(1.4) blur(12px);
  backdrop-filter: saturate(1.4) blur(12px);
}

.bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2rem;
  width: 100%;
  max-width: var(--content-width);
  height: var(--header-height);
  margin: 0 auto;
  padding: 0 var(--gutter);
  box-sizing: border-box;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
  text-decoration: none;
}

.mark {
  width: 1.5rem;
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
  gap: 1.75rem;
  margin-right: auto;
  font-size: var(--text-small);
}

nav a {
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--duration-fast) ease;
}

nav a:hover {
  color: var(--color-text-strong);
}

.end {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cta {
  display: inline-flex;
  align-items: center;
  height: 2.75rem;
  padding: 0 1rem;
  border-radius: var(--radius-md);
  background: var(--color-ink);
  color: var(--color-on-ink);
  font-size: var(--text-small);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--duration-fast) ease,
    transform var(--duration-fast) var(--ease-out);
}

.cta:hover {
  background: var(--color-ink-hover);
}

.cta:active {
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
  border-radius: var(--radius-md);
  background: var(--color-surface);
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

@media (max-width: 760px) {
  .bar {
    justify-content: space-between;
    gap: 0.5rem;
  }

  .menu-toggle {
    display: flex;
  }

  nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    margin: 0;
    padding: 0.5rem var(--gutter) 1rem;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-canvas);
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

  nav a {
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text-strong);
  }

  nav a:last-child {
    border-bottom: none;
  }
}

/* Room for the wordmark, the button and the menu on the narrowest phones. */
@media (max-width: 360px) {
  .cta {
    padding: 0 0.6rem;
  }
}
</style>
