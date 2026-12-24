<script setup lang="ts">
import AboutPage from "~/components/AboutPage.vue";
import { about } from "~/data/copy";

useSeoMeta({
  title: about.heading,
  description: about.definition,
  ogTitle: about.heading,
  ogDescription: about.definition,
  ogUrl: "https://quark.autobutler.org/about",
  ogType: "website",
  twitterTitle: about.heading,
  twitterDescription: about.definition,
});
</script>

<template>
  <AboutPage />
</template>
