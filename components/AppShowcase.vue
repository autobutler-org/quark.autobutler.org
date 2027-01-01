<script setup lang="ts">
import { computed, ref } from "vue";

import DeviceFrame from "./DeviceFrame.vue";
import SectionIntro from "./SectionIntro.vue";
import WindowFrame from "./WindowFrame.vue";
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
      :accent="activeSlide?.accent ?? 'photos'"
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
      <div class="canvas-stage">
        <div :key="activeSlide.src" class="stage-composition">
          <div class="desktop-stage">
            <WindowFrame hover-float :title="activeSlide.label">
              <div class="frame-media">
                <picture class="theme-img-light">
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
                <picture v-if="activeSlide.darkSrc" class="theme-img-dark">
                  <source
                    media="(max-width: 640px)"
                    :srcset="activeSlide.mobileDarkSrc ?? activeSlide.mobileSrc"
                    :width="activeSlide.mobileWidth"
                    :height="activeSlide.mobileHeight"
                  />
                  <img
                    :src="activeSlide.darkSrc"
                    :alt="activeSlide.alt"
                    :width="activeSlide.width"
                    :height="activeSlide.height"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </WindowFrame>
          </div>

          <div class="phone-peek" aria-hidden="true">
            <DeviceFrame variant="phone" hover-float>
              <img
                class="theme-img-light"
                :src="activeSlide.mobileSrc"
                alt=""
                :width="activeSlide.mobileWidth"
                :height="activeSlide.mobileHeight"
                loading="lazy"
                decoding="async"
              />
              <img
                v-if="activeSlide.mobileDarkSrc"
                class="theme-img-dark"
                :src="activeSlide.mobileDarkSrc"
                alt=""
                :width="activeSlide.mobileWidth"
                :height="activeSlide.mobileHeight"
                loading="lazy"
                decoding="async"
              />
            </DeviceFrame>
          </div>
        </div>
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
  margin: 2.25rem 0 1.75rem;
}

button {
  padding: 0.55rem 1.15rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-small);
  box-shadow: var(--shadow-tile);
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease,
    box-shadow var(--duration-float) var(--ease-float),
    transform var(--duration-float) var(--ease-float);
}

button:hover {
  border-color: var(--color-border-strong);
  color: var(--color-text-strong);
  transform: var(--lift-sm);
  box-shadow: var(--shadow-card);
}

button:active {
  transform: var(--press);
}

button.active {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-on-ink);
  box-shadow: var(--shadow-card);
}

.stage {
  margin: 0;
}

.canvas-stage {
  position: relative;
  padding: clamp(1.5rem, 4vw, 3.25rem) clamp(1rem, 3.5vw, 3rem) clamp(2rem, 5vw, 3.75rem);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(ellipse 65% 65% at 18% 20%, var(--color-glow-sage), transparent 72%),
    radial-gradient(ellipse 65% 65% at 85% 80%, var(--color-glow-slate), transparent 72%),
    linear-gradient(180deg, var(--color-canvas-bright) 0%, var(--color-surface-sunken) 100%);
  box-shadow: var(--shadow-card);
  box-sizing: border-box;
}

.stage-composition {
  position: relative;
  animation: slide-rise 360ms var(--ease-float) both;
}

@keyframes slide-rise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.desktop-stage {
  width: 90%;
  max-width: 58rem;
}

.frame-media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-surface-sunken);
}

.frame-media picture,
.frame-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.phone-peek {
  position: absolute;
  right: 0;
  bottom: -1.5rem;
  z-index: 2;
  width: 21%;
  max-width: 13rem;
}

figcaption {
  padding-top: 1.35rem;
  font-family: var(--font-serif);
  font-size: 1.075rem;
  font-style: italic;
  color: var(--color-text-muted);
}

/* Keep in sync with --breakpoint-sm (640px) in assets/main.css. */
@media (max-width: 640px) {
  .canvas-stage {
    padding: 1.5rem 1rem;
  }

  .desktop-stage {
    width: 100%;
    max-width: 19rem;
    margin: 0 auto;
  }

  .frame-media {
    aspect-ratio: 645 / 1398;
  }

  .phone-peek {
    display: none;
  }

  figcaption {
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  button:hover {
    transform: none;
  }

  .stage-composition {
    animation: none;
  }
}
</style>
