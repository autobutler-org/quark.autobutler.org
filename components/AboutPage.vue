<script setup lang="ts">
import AboutItems from "./AboutItems.vue";
import AboutSection from "./AboutSection.vue";
import { about } from "~/data/copy";
</script>

<template>
  <div class="about">
    <header class="opening">
      <h1>{{ about.heading }}</h1>
      <p class="definition">{{ about.definition }}</p>
    </header>

    <AboutSection :eyebrow="about.does.eyebrow" :heading="about.does.heading">
      <AboutItems :items="about.does.items" />
    </AboutSection>

    <AboutSection :eyebrow="about.different.eyebrow" :heading="about.different.heading">
      <AboutItems :items="about.different.items" />
    </AboutSection>

    <AboutSection :eyebrow="about.audience.eyebrow" :heading="about.audience.heading">
      <p>{{ about.audience.intro }}</p>
      <ul>
        <li v-for="item in about.audience.items" :key="item">{{ item }}</li>
      </ul>
    </AboutSection>

    <AboutSection :eyebrow="about.team.eyebrow" :heading="about.team.heading">
      <p>{{ about.team.body }}</p>
      <p class="links">
        <a v-for="link in about.team.links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </p>
    </AboutSection>

    <AboutSection :eyebrow="about.works.eyebrow" :heading="about.works.heading">
      <ol>
        <li v-for="step in about.works.steps" :key="step.title">
          <strong>{{ step.title }}.</strong> {{ step.body }}
        </li>
      </ol>
      <h3>{{ about.works.helpHeading }}</h3>
      <p>{{ about.works.helpBody }}</p>
      <p class="links">
        <a v-for="link in about.works.helpLinks" :key="link.href" :href="link.href">
          {{ link.label }}
        </a>
      </p>
      <h3>{{ about.works.availabilityHeading }}</h3>
      <p>{{ about.works.availabilityBody }}</p>
      <p class="links">
        <a :href="about.works.availabilityLink.href">{{ about.works.availabilityLink.label }}</a>
      </p>
    </AboutSection>

    <AboutSection :eyebrow="about.facts.eyebrow" :heading="about.facts.heading">
      <dl>
        <div v-for="row in about.facts.rows" :key="row.label" class="fact">
          <dt>{{ row.label }}</dt>
          <dd>
            <a v-if="row.href" :href="row.href">{{ row.value }}</a>
            <template v-else>{{ row.value }}</template>
          </dd>
        </div>
      </dl>
    </AboutSection>

    <AboutSection :eyebrow="about.faq.eyebrow" :heading="about.faq.heading">
      <AboutItems :items="about.faq.items" />
    </AboutSection>
  </div>
</template>

<style scoped>
.about {
  padding-bottom: var(--section-gap);
}

.opening {
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: clamp(4rem, 9vw, 7rem) var(--gutter) 0;
  box-sizing: border-box;
}

h1 {
  margin: 0 0 1.25rem;
  font-family: var(--font-serif);
  font-size: var(--text-h1);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-strong);
  text-wrap: balance;
}

.definition {
  max-width: var(--prose-width);
  margin: 0;
  font-size: var(--text-lede);
  color: var(--color-text-muted);
  text-wrap: pretty;
}

h3 {
  margin: 2.5rem 0 0.6rem;
  font-family: var(--font-serif);
  font-size: var(--text-h3);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-strong);
}

p,
li {
  line-height: 1.7;
  text-wrap: pretty;
}

p {
  margin: 0;
}

ul,
ol {
  display: grid;
  gap: 0.9rem;
  margin: 0;
  padding-left: 1.25rem;
}

p + ul {
  margin-top: 1.25rem;
}

strong {
  font-weight: 600;
  color: var(--color-text-strong);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  margin-top: 0.5rem;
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

dl {
  margin: 0;
  padding: 0.5rem 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.fact {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  align-items: center;
  gap: 0.25rem 1.5rem;
  min-height: 2.75rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid var(--color-border);
}

.fact:last-child {
  border-bottom: none;
}

dt {
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--color-text-muted);
}

dd {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}
</style>
