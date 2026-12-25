<script setup lang="ts">
import type { AboutItem } from "~/data/copy";

/** Headed paragraphs on `/about`: features, differences and FAQ answers. */
defineProps<{
  readonly items: readonly AboutItem[];
}>();
</script>

<template>
  <div class="items">
    <div v-for="item in items" :key="item.name" class="item">
      <h3>{{ item.name }}</h3>
      <p>{{ item.body }}</p>
      <p v-if="item.link">
        <a :href="item.link.href">{{ item.link.label }}</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.item {
  padding: 1.5rem 0;
  border-top: 1px solid var(--color-border-strong);
}

.item:last-child {
  border-bottom: 1px solid var(--color-border-strong);
}

h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: var(--text-h3);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
}

p {
  margin: 0.6rem 0 0;
  line-height: 1.7;
  text-wrap: pretty;
}

a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: var(--color-text-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--color-border-strong);
  text-underline-offset: 0.25em;
  transition: text-decoration-color var(--duration-fast) ease;
}

a:hover {
  text-decoration-color: currentcolor;
}
</style>
