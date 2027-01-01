<script setup lang="ts">
import { isoDay, updatedLabel } from "~/utils/docDates";
import { groupDocs, type NavDoc } from "~/utils/docsNav";
import { docsBreadcrumbs, jsonLdScript, techArticle } from "~/utils/structuredData";

const route = useRoute();

/**
 * Content paths are stored without a trailing slash, but GitHub Pages serves
 * each prerendered doc at its directory URL (`/docs/foo/`). Normalize once so
 * the payload key and the query match either form.
 */
const docPath = route.path.replace(/\/+$/, "") || "/";

const { data: doc } = await useAsyncData(`doc-${docPath}`, () =>
  queryCollection("docs").path(docPath).first()
);

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: "Doc not found" });
}

const { data: allDocs } = await useAsyncData("docs-nav", () =>
  queryCollection("docs").select("path", "title", "navigation").all()
);

const navGroups = computed(() => groupDocs((allDocs.value ?? []) as unknown as NavDoc[]));

useSeoMeta({
  title: () => `${doc.value?.title ?? "Docs"} — Quark`,
  description: () => doc.value?.description ?? undefined,
  ogTitle: () => `${doc.value?.title ?? "Docs"} — Quark`,
  ogDescription: () => doc.value?.description ?? undefined,
  ogUrl: () => `https://quark.autobutler.org${docPath}`,
  ogType: "article",
  twitterTitle: () => `${doc.value?.title ?? "Docs"} — Quark`,
  twitterDescription: () => doc.value?.description ?? undefined,
});

const updated = computed(() => updatedLabel(doc.value?.modified));
const updatedDay = computed(() => isoDay(doc.value?.modified));

useHead({
  script: computed(() => {
    const article = {
      path: docPath,
      title: doc.value?.title ?? "Docs",
      description: doc.value?.description,
      modified: doc.value?.modified,
    };
    return [jsonLdScript(techArticle(article)), jsonLdScript(docsBreadcrumbs(article))];
  }),
});
</script>

<template>
  <article class="doc">
    <DocsSidebar :groups="navGroups" :current-path="docPath" />
    <div class="prose">
      <p v-if="updated" class="updated">
        <time :datetime="updatedDay">{{ updated }}</time>
      </p>
      <ContentRenderer v-if="doc" :value="doc" />
    </div>
  </article>
</template>

<style scoped>
.doc {
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  gap: 5rem;
  align-items: start;
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: clamp(3rem, 7vw, 5.5rem) var(--gutter) var(--section-gap);
  box-sizing: border-box;
}

.prose {
  min-width: 0;
  max-width: var(--prose-width);
  font-size: 1.0625rem;
  line-height: 1.75;
  color: var(--color-text);
}

.updated {
  margin: 0 0 1rem;
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  letter-spacing: var(--tracking-wide);
  color: var(--color-text-muted);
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

.prose :deep(blockquote) {
  margin: 0 0 1.5rem;
  padding: 1.1rem 1.35rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--pastel-blue);
  box-shadow: var(--shadow-tile);
  color: var(--color-text-strong);
}

.prose :deep(li > blockquote) {
  margin-top: 0.75rem;
}

.prose :deep(blockquote p:last-child) {
  margin-bottom: 0;
}

.prose :deep(hr) {
  margin: 3rem 0;
  border: none;
  border-top: 1px solid var(--color-border);
}

.prose :deep(table) {
  display: block;
  width: 100%;
  margin: 0 0 1.5rem;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.prose :deep(th),
.prose :deep(td) {
  padding: 0.65rem 1rem 0.65rem 0;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  vertical-align: top;
}

.prose :deep(th) {
  border-bottom-color: var(--color-text-strong);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.prose :deep(code) {
  padding: 0.12em 0.4em;
  border-radius: var(--radius-sm);
  background: var(--color-surface-sunken);
  font-family: var(--font-mono);
  font-size: 0.85em;
  color: var(--color-text-strong);
}

.prose :deep(kbd) {
  display: inline-block;
  min-width: 1.5em;
  padding: 0.05em 0.45em;
  border: 1px solid var(--color-border-strong);
  border-bottom-width: 2px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-family: var(--font-mono);
  font-size: 0.8em;
  text-align: center;
  color: var(--color-text-strong);
}

.prose :deep(pre) {
  margin: 0 0 1.5rem;
  padding: 1.15rem 1.35rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  font-size: 0.875rem;
  line-height: 1.65;
  overflow-x: auto;
}

.prose :deep(pre code) {
  padding: 0;
  background: none;
  font-size: inherit;
}

/* Shiki emits both themes as variables; follow both manual toggle and OS preference. */
:global(:root[data-theme="dark"]) .prose :deep(pre span) {
  color: var(--shiki-dark);
}

@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme="light"])) .prose :deep(pre span) {
    color: var(--shiki-dark);
  }
}

.prose :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 2rem 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-window);
}

@media (max-width: 860px) {
  .doc {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
}
</style>
