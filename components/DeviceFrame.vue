<script setup lang="ts">
/**
 * Floating dark-bezel mobile or tablet presentation frame matching the App Store
 * and Google Play creative set. Masks screen corners cleanly without overlapping
 * app headers.
 */
withDefaults(
  defineProps<{
    readonly variant?: "phone" | "tablet";
    readonly hoverFloat?: boolean;
    readonly cropBottom?: boolean;
  }>(),
  {
    variant: "phone",
    hoverFloat: false,
    cropBottom: false,
  }
);
</script>

<template>
  <div
    class="device-frame"
    :class="[variant, { 'hover-float': hoverFloat, 'crop-bottom': cropBottom }]"
  >
    <div class="screen">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.device-frame {
  padding: 0.45rem;
  border-radius: 2.15rem;
  background: var(--color-device-bezel);
  box-shadow:
    var(--shadow-device),
    inset 0 0 0 1px var(--color-device-ring);
  transition:
    transform var(--duration-float) var(--ease-float),
    box-shadow var(--duration-float) var(--ease-float);
  box-sizing: border-box;
}

.device-frame.tablet {
  padding: 0.55rem;
  border-radius: 1.55rem;
}

.device-frame.hover-float:hover {
  transform: var(--lift-md);
  box-shadow:
    var(--shadow-device-hover),
    inset 0 0 0 1px var(--color-device-ring);
}

.device-frame.crop-bottom {
  padding-bottom: 0;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}

.screen {
  overflow: hidden;
  border-radius: 1.7rem;
  background: var(--color-device-screen-bg);
  line-height: 0;
}

.tablet .screen {
  border-radius: 1.05rem;
}

.crop-bottom .screen {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}

.screen :slotted(img),
.screen :slotted(picture) {
  display: block;
  width: 100%;
  height: auto;
}

@media (prefers-reduced-motion: reduce) {
  .device-frame {
    transition: none;
  }

  .device-frame.hover-float:hover {
    transform: none;
  }
}
</style>
