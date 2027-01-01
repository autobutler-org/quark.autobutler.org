<script setup lang="ts">
import type { AccentDomain } from "~/data/copy";

/**
 * The header every landing section opens with: a tracked mono eyebrow (optionally
 * tinted with a Quark domain accent), a serif heading, and an optional lede.
 * Copy comes in through props from `data/copy.ts`; this component holds no strings
 * of its own.
 */
withDefaults(
  defineProps<{
    readonly eyebrow: string;
    readonly heading: string;
    readonly lede?: string;
    readonly accent?: AccentDomain;
    readonly align?: "left" | "center";
  }>(),
  {
    lede: undefined,
    accent: undefined,
    align: "left",
  }
);
</script>

<template>
  <header class="intro" :class="[align, accent ? `accent-${accent}` : undefined]">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h2>{{ heading }}</h2>
    <p v-if="lede" class="lede">{{ lede }}</p>
  </header>
</template>

<style scoped>
.intro {
  max-width: 44rem;
}

.intro.center {
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}

.intro.center .lede {
  margin-left: auto;
  margin-right: auto;
}

.eyebrow {
  margin: 0 0 1rem;
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.accent-home .eyebrow {
  color: var(--accent-home);
}

.accent-photos .eyebrow {
  color: var(--accent-photos);
}

.accent-files .eyebrow {
  color: var(--accent-files);
}

.accent-books .eyebrow {
  color: var(--accent-books);
}

.accent-calendar .eyebrow {
  color: var(--accent-calendar);
}

.accent-music .eyebrow {
  color: var(--accent-music);
}

h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: var(--text-h2);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-strong);
  text-wrap: balance;
}

.lede {
  max-width: var(--lede-width);
  margin: 1.1rem 0 0;
  font-size: var(--text-lede);
  color: var(--color-text-muted);
  text-wrap: pretty;
}
</style>
