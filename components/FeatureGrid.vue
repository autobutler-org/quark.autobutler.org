<script setup lang="ts">
import { nextTick, ref } from "vue";

import SectionIntro from "./SectionIntro.vue";
import { features } from "~/data/copy";

const activeFeature = ref<string | null>(null);
const gridRef = ref<HTMLUListElement | null>(null);

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

/**
 * Single-open accordion with FLIP motion: the clicked card stays anchored in
 * its column and grows downward while neighboring cards glide smoothly around
 * it to keep every row flush with zero gaps.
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

  activeFeature.value = activeFeature.value === name ? null : name;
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
          'has-shot': Boolean(feature.screenshot),
          expanded: activeFeature === feature.name,
        }"
      >
        <details :open="activeFeature === feature.name">
          <summary @click.prevent="toggleFeature(feature.name)">
            <div class="meta">
              <span class="index" aria-hidden="true">{{ String(index + 1).padStart(2, "0") }}</span>
              <span v-if="feature.badge" class="badge">{{ feature.badge }}</span>
              <span class="toggle" aria-hidden="true"></span>
            </div>
            <div
              v-if="feature.illustration && activeFeature !== feature.name"
              class="art"
              :class="feature.illustration"
              aria-hidden="true"
            >
              <template v-if="feature.illustration === 'files'">
                <span v-for="row in 3" :key="row" class="file"
                  ><span class="glyph"></span><span class="line"></span
                ></span>
              </template>
              <template v-else-if="feature.illustration === 'photos'">
                <span v-for="tile in 6" :key="tile" class="tile"></span>
              </template>
              <template v-else-if="feature.illustration === 'docs'">
                <span class="doc-head"></span>
                <span v-for="line in 4" :key="line" class="doc-line"></span>
              </template>
              <template v-else-if="feature.illustration === 'sheets'">
                <span v-for="cell in 9" :key="cell" class="cell"></span>
              </template>
              <template v-else-if="feature.illustration === 'books'">
                <span v-for="spine in 4" :key="spine" class="spine"></span>
              </template>
              <template v-else-if="feature.illustration === 'vault'">
                <span v-for="row in 3" :key="row" class="vault-row"
                  ><span class="dot"></span><span class="dots"></span
                ></span>
              </template>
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

/* Uniform-height preview sketches on collapsed top-row cards; hidden when open. */
.art {
  height: 6rem;
  margin-bottom: 1.5rem;
  box-sizing: border-box;
}

.files {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.45rem;
  max-width: 15rem;
}

.file {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.42rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-canvas);
}

.file .glyph {
  flex: 0 0 auto;
  width: 0.85rem;
  height: 0.65rem;
  border-radius: 2px;
  background: var(--pastel-blue);
}

.file .line {
  height: 0.35rem;
  border-radius: var(--radius-pill);
  background: var(--color-border-strong);
}

.file:nth-child(1) .line {
  width: 58%;
}

.file:nth-child(2) .line {
  width: 40%;
}

.file:nth-child(2) .glyph {
  background: var(--pastel-green);
}

.file:nth-child(3) .line {
  width: 72%;
}

.file:nth-child(3) .glyph {
  background: var(--pastel-yellow);
}

.photos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
  max-width: 9.5rem;
}

.tile {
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

.docs {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.55rem;
  max-width: 14rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-canvas);
}

.doc-head {
  width: 48%;
  height: 0.5rem;
  border-radius: var(--radius-pill);
  background: var(--pastel-blue);
}

.doc-line {
  height: 0.32rem;
  border-radius: var(--radius-pill);
  background: var(--color-border-strong);
}

.doc-line:nth-child(2) {
  width: 92%;
}

.doc-line:nth-child(3) {
  width: 78%;
}

.doc-line:nth-child(4) {
  width: 86%;
}

.doc-line:nth-child(5) {
  width: 55%;
}

.sheets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.35rem;
  max-width: 14rem;
}

.cell {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-canvas);
}

.cell:nth-child(-n + 3) {
  background: var(--pastel-green);
  border-color: transparent;
}

.books {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  max-width: 11rem;
}

.spine {
  flex: 1;
  height: 100%;
  border-radius: var(--radius-sm);
  background: var(--pastel-blue);
}

.spine:nth-child(2) {
  height: 86%;
  background: var(--pastel-yellow);
}

.spine:nth-child(3) {
  height: 94%;
  background: var(--pastel-red);
}

.spine:nth-child(4) {
  height: 78%;
  background: var(--pastel-green);
}

.vault {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.45rem;
  max-width: 15rem;
}

.vault-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.42rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-canvas);
}

.vault-row .dot {
  flex: 0 0 auto;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: var(--pastel-yellow);
}

.vault-row:nth-child(2) .dot {
  background: var(--pastel-blue);
}

.vault-row:nth-child(3) .dot {
  background: var(--pastel-green);
}

.vault-row .dots {
  width: 50%;
  height: 0.35rem;
  border-radius: var(--radius-pill);
  background: var(--color-border-strong);
}

h3 {
  margin: auto 0 0;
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

  .card.has-shot.expanded,
  .card.has-shot:has(> details[open]) {
    grid-row: span 4;
  }
}

/*
 * Keep in sync with --breakpoint-md (960px) in assets/main.css.
 * Three uniform columns let closed cards sit in five flush rows (3 x 5 = 15).
 * When a card opens it stays anchored in its own column and grows vertically
 * (span 4 -> 14 + 4 = 18 = 6 x 3 exact), while `grid-auto-flow: dense` flows
 * sibling cards smoothly around it with zero gaps.
 */
@media (min-width: 960px) {
  .bento {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(9.5rem, auto);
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
