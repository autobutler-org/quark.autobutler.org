<script setup lang="ts">
import LandingPage from "~/components/LandingPage.vue";
import { definition } from "~/data/copy";
import { jsonLdScript, softwareApplication, webSite } from "~/utils/structuredData";

// Pre-release: no price or offers until Quark is on sale.
useHead({
  script: [jsonLdScript(softwareApplication(definition)), jsonLdScript(webSite())],
});
</script>

<template>
  <LandingPage />
</template>
