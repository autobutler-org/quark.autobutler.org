<script setup lang="ts">
import ActionButton from "./ActionButton.vue";
import DeviceFrame from "./DeviceFrame.vue";
import WindowFrame from "./WindowFrame.vue";
import { hero } from "~/data/copy";
</script>

<template>
  <section class="hero">
    <div class="studio-glow" aria-hidden="true"></div>
    <div class="inner">
      <div class="lockup">
        <div class="brand-badge" aria-hidden="true">
          <img :src="hero.logo.src" alt="" width="912" height="912" />
        </div>
        <p class="eyebrow">{{ hero.eyebrow }}</p>
        <h1>{{ hero.headline }}</h1>
        <h2>{{ hero.question }}</h2>
        <p class="definition">{{ hero.definition }}</p>
        <p class="lede">{{ hero.lede }}</p>
        <div class="actions">
          <ActionButton :link="hero.primary" />
          <ActionButton :link="hero.secondary" variant="secondary" />
        </div>
      </div>

      <div class="stage" aria-hidden="true">
        <div class="layer layer-books float-ambient-delayed">
          <WindowFrame size="compact">
            <img
              class="theme-img-light"
              :src="hero.previews.books.src"
              alt=""
              :width="hero.previews.books.width"
              :height="hero.previews.books.height"
              decoding="async"
            />
            <img
              v-if="hero.previews.books.darkSrc"
              class="theme-img-dark"
              :src="hero.previews.books.darkSrc"
              alt=""
              :width="hero.previews.books.width"
              :height="hero.previews.books.height"
              loading="lazy"
              decoding="async"
            />
          </WindowFrame>
        </div>

        <div class="layer layer-calendar float-ambient">
          <WindowFrame size="compact">
            <img
              class="theme-img-light"
              :src="hero.previews.calendar.src"
              alt=""
              :width="hero.previews.calendar.width"
              :height="hero.previews.calendar.height"
              decoding="async"
            />
            <img
              v-if="hero.previews.calendar.darkSrc"
              class="theme-img-dark"
              :src="hero.previews.calendar.darkSrc"
              alt=""
              :width="hero.previews.calendar.width"
              :height="hero.previews.calendar.height"
              loading="lazy"
              decoding="async"
            />
          </WindowFrame>
        </div>

        <div class="layer layer-files float-ambient-delayed">
          <WindowFrame size="compact">
            <img
              class="theme-img-light"
              :src="hero.previews.files.src"
              alt=""
              :width="hero.previews.files.width"
              :height="hero.previews.files.height"
              decoding="async"
            />
            <img
              v-if="hero.previews.files.darkSrc"
              class="theme-img-dark"
              :src="hero.previews.files.darkSrc"
              alt=""
              :width="hero.previews.files.width"
              :height="hero.previews.files.height"
              loading="lazy"
              decoding="async"
            />
          </WindowFrame>
        </div>

        <div class="layer layer-photos">
          <WindowFrame hover-float>
            <img
              class="theme-img-light"
              :src="hero.previews.photos.src"
              alt=""
              :width="hero.previews.photos.width"
              :height="hero.previews.photos.height"
              fetchpriority="high"
              decoding="async"
            />
            <img
              v-if="hero.previews.photos.darkSrc"
              class="theme-img-dark"
              :src="hero.previews.photos.darkSrc"
              alt=""
              :width="hero.previews.photos.width"
              :height="hero.previews.photos.height"
              loading="lazy"
              decoding="async"
            />
          </WindowFrame>
        </div>

        <div class="layer layer-phone float-ambient">
          <DeviceFrame variant="phone" hover-float>
            <img
              class="theme-img-light"
              :src="hero.previews.mobile.src"
              alt=""
              :width="hero.previews.mobile.width"
              :height="hero.previews.mobile.height"
              decoding="async"
            />
            <img
              v-if="hero.previews.mobile.darkSrc"
              class="theme-img-dark"
              :src="hero.previews.mobile.darkSrc"
              alt=""
              :width="hero.previews.mobile.width"
              :height="hero.previews.mobile.height"
              loading="lazy"
              decoding="async"
            />
          </DeviceFrame>
        </div>
      </div>

      <dl class="facts" :aria-label="hero.factsLabel">
        <div v-for="fact in hero.facts" :key="fact.label" class="fact">
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: clip;
}

/* Soft studio corner glows matching appstore/headers/header-universal. */
.studio-glow {
  position: absolute;
  inset: -6rem 0 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(ellipse 46% 52% at 14% 34%, var(--color-glow-sage), transparent 72%),
    radial-gradient(ellipse 48% 54% at 86% 32%, var(--color-glow-slate), transparent 72%),
    radial-gradient(ellipse 56% 44% at 50% 68%, var(--color-glow-warm), transparent 75%);
}

.inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: clamp(2rem, 4.5vw, 3.25rem) var(--gutter) clamp(2rem, 5vw, 3.5rem);
  box-sizing: border-box;
}

.lockup {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 46rem;
}

.brand-badge {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  margin-bottom: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.9rem;
  background: var(--color-surface);
  box-shadow: var(--shadow-tile);
}

.brand-badge img {
  width: 2.2rem;
  height: auto;
}

.eyebrow {
  margin: 0 0 0.7rem;
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--accent-home);
}

h1 {
  max-width: 12ch;
  margin: 0;
  font-family: var(--font-serif);
  font-size: var(--text-display);
  font-weight: 400;
  line-height: var(--leading-tight);
  letter-spacing: -0.03em;
  color: var(--color-text-strong);
  text-wrap: balance;
}

h2 {
  margin: 1.25rem 0 0;
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.definition {
  max-width: var(--lede-width);
  margin: 0.5rem 0 0;
  font-size: var(--text-lede);
  font-weight: 500;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
  text-wrap: pretty;
}

.lede {
  max-width: var(--lede-width);
  margin: 0.45rem 0 0;
  font-size: var(--text-body);
  color: var(--color-text-muted);
  text-wrap: pretty;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

/* Layered floating window composition echoing appstore/headers/header-universal. */
.stage {
  position: relative;
  width: 100%;
  max-width: 68rem;
  margin-top: clamp(2rem, 4vw, 3rem);
  padding: 0 0 clamp(2rem, 4vw, 3rem);
  box-sizing: border-box;
}

.layer-photos {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 48rem;
  margin: 0 auto;
}

.layer-books,
.layer-calendar,
.layer-files {
  display: none;
}

.layer-phone {
  display: none;
}

@media (min-width: 641px) {
  .stage {
    padding-bottom: 3.5rem;
  }

  .layer-photos {
    width: 82%;
    margin-left: 4%;
    margin-right: auto;
  }

  .layer-phone {
    display: block;
    position: absolute;
    right: 2%;
    bottom: 0.25rem;
    z-index: 4;
    width: 24%;
    max-width: 13.5rem;
  }
}

@media (min-width: 960px) {
  .stage {
    padding: 3.25rem 0 4rem;
  }

  .layer-photos {
    width: 66%;
    max-width: 46rem;
    margin: 0 auto;
  }

  .layer-books {
    display: block;
    position: absolute;
    left: -1.5%;
    top: 0;
    z-index: 1;
    width: 31%;
    opacity: 0.94;
  }

  .layer-calendar {
    display: block;
    position: absolute;
    left: 1%;
    bottom: 2.25rem;
    z-index: 2;
    width: 33%;
  }

  .layer-files {
    display: block;
    position: absolute;
    right: -1%;
    top: 0.75rem;
    z-index: 1;
    width: 32%;
    opacity: 0.96;
  }

  .layer-phone {
    right: 2.5%;
    bottom: 0.5rem;
    z-index: 4;
    width: 19.5%;
    max-width: 13.25rem;
  }
}

/* Elevated horizontal facts bar resting cleanly below the floating stage. */
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(11.5rem, 100%), 1fr));
  gap: 0.25rem;
  width: 100%;
  margin: clamp(1.5rem, 3.5vw, 2.5rem) 0 0;
  padding: 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface-elevated);
  box-shadow: var(--shadow-card);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-sizing: border-box;
}

.fact {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.85rem 1.1rem;
  border-radius: var(--radius-md);
}

dt {
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

dd {
  margin: 0;
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--color-text-strong);
}

@media (max-width: 640px) {
  .actions {
    width: 100%;
  }

  .fact {
    flex-direction: row;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.5rem 1rem;
    padding: 0.7rem 0.85rem;
    border-bottom: 1px solid var(--color-border);
    border-radius: 0;
  }

  .fact:last-child {
    border-bottom: none;
  }
}
</style>
