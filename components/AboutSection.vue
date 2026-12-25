<script setup lang="ts">
import SectionIntro from "./SectionIntro.vue";

/** One `/about` section: the landing page's section header beside its content. */
defineProps<{
  readonly eyebrow: string;
  readonly heading: string;
}>();
</script>

<template>
  <section class="about-section">
    <div class="aside">
      <SectionIntro :eyebrow="eyebrow" :heading="heading" />
    </div>
    <div class="body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.about-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--section-gap) var(--gutter) 0;
  box-sizing: border-box;
}

.body {
  min-width: 0;
  max-width: var(--prose-width);
}

@media (min-width: 960px) {
  .about-section {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 5rem;
  }

  .aside {
    position: sticky;
    top: calc(var(--header-height) + 2.5rem);
    align-self: start;
  }
}
</style>
