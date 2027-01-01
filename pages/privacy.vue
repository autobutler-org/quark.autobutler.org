<script setup lang="ts">
const { data: page } = await useAsyncData("legal-privacy", () =>
  queryCollection("legal").path("/legal/privacy").first()
);

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: "Privacy policy not found" });
}

const title = "Privacy Policy — Quark";
const description =
  "What data Quark handles, what stays on your own devices, every mobile permission, and when optional network requests leave your home.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: "https://quark.autobutler.org/privacy",
  ogType: "article",
  twitterTitle: title,
  twitterDescription: description,
});
</script>

<template>
  <article class="page">
    <div class="prose">
      <ContentRenderer v-if="page" :value="page" />
    </div>
  </article>
</template>

<style scoped>
.page {
  width: 100%;
  max-width: var(--prose-width);
  margin: 0 auto;
  padding: clamp(4rem, 9vw, 7rem) var(--gutter) var(--section-gap);
  box-sizing: border-box;
}

.prose {
  min-width: 0;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: var(--color-text);
}

.prose :deep(h1),
.prose :deep(h2) {
  font-family: var(--font-serif);
  font-weight: 400;
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-strong);
  text-wrap: balance;
}

.prose :deep(h1) {
  margin: 0 0 2rem;
  font-size: var(--text-h1);
  line-height: 1.05;
}

.prose :deep(h2) {
  margin: 3.5rem 0 1rem;
  font-size: 2rem;
  line-height: 1.15;
}

.prose :deep(h3) {
  margin: 2.25rem 0 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
}

.prose :deep(h2 a),
.prose :deep(h3 a) {
  color: inherit;
  text-decoration: none;
}

.prose :deep(p) {
  margin: 0 0 1.25rem;
  text-wrap: pretty;
}

.prose :deep(a) {
  color: var(--color-text-strong);
  text-decoration: underline;
  text-decoration-color: var(--color-border-strong);
  text-underline-offset: 0.2em;
  transition: text-decoration-color var(--duration-fast) ease;
}

.prose :deep(a:hover) {
  text-decoration-color: currentcolor;
}

.prose :deep(strong) {
  font-weight: 600;
  color: var(--color-text-strong);
}

.prose :deep(ul),
.prose :deep(ol) {
  margin: 0 0 1.25rem;
  padding-left: 1.25rem;
}

.prose :deep(li) {
  margin: 0.4rem 0;
  padding-left: 0.25rem;
}

.prose :deep(li::marker) {
  color: var(--color-text-muted);
}

.prose :deep(hr) {
  margin: 2.5rem 0;
  border: 0;
  border-top: 1px solid var(--color-border);
}

.prose :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.9em;
  padding: 0.1em 0.35em;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}

.prose :deep(table) {
  width: 100%;
  margin: 1.5rem 0;
  border-collapse: collapse;
  font-size: var(--text-small);
  line-height: 1.55;
}

.prose :deep(th),
.prose :deep(td) {
  padding: 0.75rem 0.75rem 0.75rem 0;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  vertical-align: top;
}

.prose :deep(th) {
  font-weight: 600;
  color: var(--color-text-strong);
}
</style>
