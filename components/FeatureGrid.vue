<script setup lang="ts">
import { nextTick, reactive, ref } from "vue";

import SectionIntro from "./SectionIntro.vue";
import { features } from "~/data/copy";

const expanded = reactive<Record<string, boolean>>({});
const gridRef = ref<HTMLUListElement | null>(null);

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

/**
 * FLIP-animates surrounding cards when a feature opens or closes. The clicked
 * card stays anchored in its own column and grows downward, while neighboring
 * cards glide smoothly around it to keep every row flush with zero gaps.
 */
async function toggleFeature(name: string) {
  const grid = gridRef.value;
  const items = grid
    ? Array.from(grid.children).filter((el): el is HTMLElement => el instanceof HTMLElement)
    : [];
  const shouldAnimate = items.length > 0 && !prefersReducedMotion();

  const before = new Map<HTMLElement, DOMRect>();
  if (shouldAnimate) {
    for (const el of items) {
      before.set(el, el.getBoundingClientRect());
    }
  }

  expanded[name] = !expanded[name];
  await nextTick();

  if (!shouldAnimate) return;

  for (const el of items) {
    const first = before.get(el);
    if (!first) continue;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;

    el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], {
      duration: 380,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  }
}
</script>

<template>
  <section class="features">
    <SectionIntro :eyebrow="features.eyebrow" :heading="features.heading" :lede="features.lede" />
    <ul ref="gridRef" class="bento">
      <li
        v-for="(feature, index) in features.items"
        :key="feature.name"
        class="card reveal"
        :class="{
          upcoming: feature.upcoming,
          lead: feature.illustration,
          'has-shot': Boolean(feature.screenshot),
          expanded: Boolean(expanded[feature.name]),
        }"
      >
        <details :open="Boolean(expanded[feature.name])">
          <summary @click.prevent="toggleFeature(feature.name)">
            <div class="meta">
              <span class="index" aria-hidden="true">{{ String(index + 1).padStart(2, "0") }}</span>
              <span v-if="feature.badge" class="badge">{{ feature.badge }}</span>
              <span class="toggle" aria-hidden="true"></span>
            </div>
            <h3>{{ feature.name }}</h3>
          </summary>
          <div class="detail">
            <p>{{ feature.body }}</p>
            <div v-if="feature.screenshot" class="shot">
              <img
                :src="feature.screenshot.src"
                :alt="feature.screenshot.alt"
                :width="feature.screenshot.width"
                :height="feature.screenshot.height"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </details>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.features {
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--section-gap) var(--gutter) 0;
  box-sizing: border-box;
}

.bento {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-flow: dense;
  align-items: stretch;
  gap: 0.75rem;
  margin: 3.5rem 0 0;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  flex-direction: column;
  padding: var(--card-pad);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-none);
  transition:
    box-shadow var(--duration-fast) ease,
    border-color var(--duration-fast) ease,
    background-color var(--duration-fast) ease;
}

.card:hover {
  box-shadow: var(--shadow-hover);
}

.card.expanded,
.card:has(> details[open]) {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
}

details {
  display: flex;
  flex-direction: column;
  height: 100%;
}

summary {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-md);
  cursor: pointer;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

.meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 1.5rem;
  margin-bottom: 1.5rem;
}

.toggle {
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid var(--color-text-muted);
  border-bottom: 2px solid var(--color-text-muted);
  transform: rotate(45deg);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

details[open] .toggle {
  transform: rotate(-135deg);
}

.index {
  margin-right: auto;
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  color: var(--color-text-muted);
}

.badge {
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  background: var(--pastel-yellow);
  color: var(--pastel-yellow-ink);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
}

.upcoming {
  border-style: dashed;
  border-color: var(--color-border-strong);
  background: var(--color-surface-sunken);
}

h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: var(--text-h3);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
}

.detail {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1rem;
}

details[open] .detail {
  animation: detail-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

details[open] .shot {
  animation: shot-in 400ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes detail-in {
  from {
    opacity: 0;
    transform: translateY(0.45rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shot-in {
  from {
    opacity: 0;
    transform: translateY(0.8rem) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

.shot {
  width: 100%;
  max-width: 14rem;
  margin: 0.25rem auto 0;
  overflow: hidden;
  aspect-ratio: 645 / 1398;
  border: 1px solid var(--color-border-strong);
  border-radius: 1.5rem;
  background: var(--color-surface-sunken);
  box-shadow: var(--shadow-hover);
}

.shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Keep in sync with --breakpoint-sm (640px) in assets/main.css. */
@media (min-width: 641px) {
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: minmax(9.5rem, auto);
  }

  .card.expanded,
  .card:has(> details[open]) {
    grid-row: span 2;
  }

  .card.has-shot.expanded,
  .card.has-shot:has(> details[open]) {
    grid-row: span 4;
  }
}

/*
 * Keep in sync with --breakpoint-md (960px) in assets/main.css.
 * Three uniform columns let closed cards sit in five flush rows (3 x 5 = 15).
 * When a card opens it stays anchored in its own column and grows vertically
 * (span 4 for cards with a mobile screenshot -> 14 + 4 = 18 = 6 x 3 exact),
 * while `grid-auto-flow: dense` flows sibling cards smoothly around it with
 * zero gaps.
 */
@media (min-width: 960px) {
  .bento {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(9.5rem, auto);
  }

  .card.expanded,
  .card:has(> details[open]) {
    grid-row: span 2;
  }

  .card.has-shot.expanded,
  .card.has-shot:has(> details[open]) {
    grid-row: span 4;
  }
}

@media (prefers-reduced-motion: reduce) {
  details[open] .detail,
  details[open] .shot {
    animation: none;
  }
}
</style>
