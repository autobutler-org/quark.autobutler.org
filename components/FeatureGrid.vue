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
 * FLIP-animates every card in the grid when a feature opens or closes so
 * neighboring cards glide smoothly into vacated slots with zero layout gaps.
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
            <div v-if="feature.illustration === 'files'" class="art files" aria-hidden="true">
              <span v-for="row in 4" :key="row" class="file"
                ><span class="glyph"></span><span class="line"></span
              ></span>
            </div>
            <div
              v-else-if="feature.illustration === 'photos'"
              class="art photos"
              aria-hidden="true"
            >
              <span v-for="tile in 6" :key="tile" class="tile"></span>
            </div>
            <h3>{{ feature.name }}</h3>
          </summary>
          <div class="detail" :class="{ 'has-shot': Boolean(feature.screenshot) }">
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

/*
 * Opened cards expand to span the entire row while `grid-auto-flow: dense`
 * pulls neighboring closed cards into the vacated slots so rows stay flush
 * with no ragged gaps.
 */
.card.expanded,
.card:has(> details[open]) {
  grid-column: 1 / -1;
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
  flex: 1;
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
  margin-bottom: 2rem;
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

/* Small abstract sketches for the two lead cards: a file list and a photo grid. */
.art {
  margin-bottom: 2rem;
}

.files {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  max-width: 22rem;
}

.file {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-canvas);
}

.file .glyph {
  flex: 0 0 auto;
  width: 1rem;
  height: 0.8rem;
  border-radius: 2px;
  background: var(--pastel-blue);
}

.file .line {
  height: 0.4rem;
  border-radius: var(--radius-pill);
  background: var(--color-border-strong);
}

.file:nth-child(1) .line {
  width: 55%;
}

.file:nth-child(2) .line {
  width: 38%;
}

.file:nth-child(2) .glyph {
  background: var(--pastel-green);
}

.file:nth-child(3) .line {
  width: 68%;
}

.file:nth-child(3) .glyph {
  background: var(--pastel-yellow);
}

.file:nth-child(4) .line {
  width: 30%;
}

.photos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
  max-width: 15rem;
}

.tile {
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  background: var(--pastel-yellow);
}

.tile:nth-child(2),
.tile:nth-child(6) {
  background: var(--pastel-green);
}

.tile:nth-child(3),
.tile:nth-child(4) {
  background: var(--pastel-blue);
}

.tile:nth-child(5) {
  background: var(--pastel-red);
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  margin-top: 1.25rem;
}

details[open] .detail {
  animation: detail-in 340ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

details[open] .shot {
  animation: shot-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes detail-in {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shot-in {
  from {
    opacity: 0;
    transform: translateY(0.9rem) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

p {
  margin: 0;
  max-width: 38rem;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

.shot {
  width: 100%;
  max-width: 15rem;
  margin: 0 auto;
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
  }

  .detail.has-shot {
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 15rem);
    align-items: start;
    gap: 1.5rem 2.5rem;
  }

  .shot {
    margin: 0 0 0 auto;
  }
}

/*
 * Keep in sync with --breakpoint-md (960px) in assets/main.css.
 * Three uniform columns let `grid-auto-flow: dense` pack all 15 closed cards
 * into five clean rows (3 x 5) and fill vacated slots with zero gaps whenever
 * any card expands across the full row.
 */
@media (min-width: 960px) {
  .bento {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .card.expanded p {
    font-size: 1.0625rem;
  }

  .lead h3 {
    margin-top: auto;
    font-size: 2.25rem;
    letter-spacing: var(--tracking-tight);
  }
}

@media (prefers-reduced-motion: reduce) {
  details[open] .detail,
  details[open] .shot {
    animation: none;
  }
}
</style>
