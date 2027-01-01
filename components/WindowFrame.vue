<script setup lang="ts">
/**
 * Floating desktop window presentation frame matching the App Store and Google
 * Play marketing headers: warm neutral titlebar, subtle window controls, soft
 * hairline border, and multi-layer diffused ambient shadow.
 */
withDefaults(
  defineProps<{
    readonly size?: "default" | "compact";
    readonly hoverFloat?: boolean;
    readonly title?: string;
  }>(),
  {
    size: "default",
    hoverFloat: false,
    title: undefined,
  }
);
</script>

<template>
  <div class="window-frame" :class="[size, { 'hover-float': hoverFloat }]">
    <div class="titlebar" aria-hidden="true">
      <span class="dots">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </span>
      <span v-if="title" class="title">{{ title }}</span>
    </div>
    <div class="viewport">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.window-frame {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-window);
  transition:
    transform var(--duration-float) var(--ease-float),
    box-shadow var(--duration-float) var(--ease-float),
    border-color var(--duration-fast) ease;
}

.window-frame.compact {
  border-radius: var(--radius-md);
}

.window-frame.hover-float:hover {
  transform: var(--lift-md);
  box-shadow: var(--shadow-window-hover);
  border-color: var(--color-border-strong);
}

.titlebar {
  position: relative;
  display: flex;
  align-items: center;
  height: 1.85rem;
  padding: 0 0.85rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-window-bar);
  user-select: none;
}

.compact .titlebar {
  height: 1.25rem;
  padding: 0 0.55rem;
}

.dots {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.compact .dots {
  gap: 0.25rem;
}

.dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--color-window-dot);
}

.compact .dot {
  width: 0.32rem;
  height: 0.32rem;
}

.title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: var(--tracking-wide);
  color: var(--color-text-muted);
  white-space: nowrap;
}

.viewport {
  display: block;
  width: 100%;
  background: var(--color-surface-sunken);
  line-height: 0;
}

.viewport :slotted(img),
.viewport :slotted(picture) {
  display: block;
  width: 100%;
  height: auto;
}

@media (prefers-reduced-motion: reduce) {
  .window-frame {
    transition: none;
  }

  .window-frame.hover-float:hover {
    transform: none;
  }
}
</style>
