<script setup lang="ts">
import SectionIntro from "./SectionIntro.vue";
import { howItWorks } from "~/data/copy";
</script>

<template>
  <section id="how" class="how">
    <SectionIntro :eyebrow="howItWorks.eyebrow" :heading="howItWorks.heading" accent="calendar" />
    <ol class="steps">
      <li v-for="(step, index) in howItWorks.steps" :key="step.title" class="reveal">
        <span class="number" aria-hidden="true">{{ String(index + 1).padStart(2, "0") }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.body }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.how {
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--section-gap) var(--gutter) 0;
  box-sizing: border-box;
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: 1.25rem;
  margin: 3rem 0 0;
  padding: 0;
  list-style: none;
}

li {
  padding: var(--card-pad);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  transition:
    transform var(--duration-float) var(--ease-float),
    box-shadow var(--duration-float) var(--ease-float),
    border-color var(--duration-fast) ease;
}

li:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-card-hover);
  transform: var(--lift-sm);
}

.number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-bottom: 1.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface-sunken);
  font-family: var(--font-mono);
  font-size: var(--text-small);
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: lining-nums;
  color: var(--accent-calendar);
}

h3 {
  margin: 0 0 0.6rem;
  font-family: var(--font-serif);
  font-size: var(--text-h3);
  font-weight: 400;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
}

p {
  margin: 0;
  max-width: 34ch;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

@media (prefers-reduced-motion: reduce) {
  li:hover {
    transform: none;
  }
}
</style>
