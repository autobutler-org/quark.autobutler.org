<script setup lang="ts">
import { computed, ref } from "vue";

import SectionIntro from "./SectionIntro.vue";
import { appShowcase } from "~/data/copy";

const current = ref(0);
const activeSlide = computed(() => appShowcase.slides[current.value] ?? appShowcase.slides[0]);
</script>

<template>
  <section class="showcase" :aria-label="appShowcase.heading">
    <SectionIntro
      :eyebrow="appShowcase.eyebrow"
      :heading="appShowcase.heading"
      :lede="appShowcase.lede"
    />
    <div class="tabs" role="tablist" :aria-label="appShowcase.tabListLabel">
      <button
        v-for="(slide, index) in appShowcase.slides"
        :key="slide.src"
        type="button"
        role="tab"
        :aria-selected="current === index"
        :class="{ active: current === index }"
        @click="current = index"
      >
        {{ slide.label }}
      </button>
    </div>
    <figure v-if="activeSlide" class="stage reveal">
      <div class="frame">
        <picture :key="activeSlide.src">
          <source
            media="(max-width: 640px)"
            :srcset="activeSlide.mobileSrc"
            :width="activeSlide.mobileWidth"
            :height="activeSlide.mobileHeight"
          />
          <img
            :src="activeSlide.src"
            :alt="activeSlide.alt"
            :width="activeSlide.width"
            :height="activeSlide.height"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>{{ activeSlide.caption }}</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.showcase {
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--section-gap) var(--gutter) 0;
  box-sizing: border-box;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 2.5rem 0 1.5rem;
}

button {
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-small);
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease,
    transform var(--duration-fast) var(--ease-out);
}

button:hover {
  border-color: var(--color-text-strong);
  color: var(--color-text-strong);
}

button:active {
  transform: var(--press);
}

button.active {
  border-color: var(--color-text-strong);
  background: var(--color-text-strong);
  color: var(--color-canvas);
}

.stage {
  margin: 0;
}

.frame {
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface-sunken);
  box-shadow: var(--shadow-hover);
}

.frame picture,
.frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

figcaption {
  padding-top: 1rem;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-style: italic;
  color: var(--color-text-muted);
}

/* Keep in sync with --breakpoint-sm (640px) in assets/main.css. */
@media (max-width: 640px) {
  .frame {
    max-width: 22rem;
    margin: 0 auto;
    aspect-ratio: 645 / 1398;
    border-radius: 1.75rem;
  }

  figcaption {
    text-align: center;
  }
}
</style>
