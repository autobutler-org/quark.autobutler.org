<script setup lang="ts">
import { onMounted, ref } from "vue";

import { masthead } from "~/data/copy";
import {
  applyThemePreference,
  nextThemePreference,
  readThemePreference,
  type ThemePreference,
} from "~/utils/theme";

const theme = ref<ThemePreference>("system");

const options: readonly { readonly value: ThemePreference; readonly label: string }[] = [
  { value: "light", label: masthead.themeToggle.light },
  { value: "system", label: masthead.themeToggle.system },
  { value: "dark", label: masthead.themeToggle.dark },
];

onMounted(() => {
  theme.value = readThemePreference();
});

function selectTheme(next: ThemePreference): void {
  theme.value = next;
  applyThemePreference(next);
}

function cycleTheme(): void {
  selectTheme(nextThemePreference(theme.value));
}

function currentLabel(): string {
  return (
    options.find((option) => option.value === theme.value)?.label ?? masthead.themeToggle.system
  );
}
</script>

<template>
  <div class="theme-switcher">
    <div class="segmented" role="group" :aria-label="masthead.themeToggle.groupLabel">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="segment"
        :class="{ active: theme === option.value }"
        :aria-label="option.label"
        :title="option.label"
        :aria-pressed="theme === option.value"
        @click="selectTheme(option.value)"
      >
        <svg
          v-if="option.value === 'light'"
          class="icon"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.4" />
          <path
            d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </svg>
        <svg
          v-else-if="option.value === 'system'"
          class="icon"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2.75"
            width="12"
            height="8.25"
            rx="1.5"
            stroke="currentColor"
            stroke-width="1.4"
          />
          <path
            d="M5.5 13.25h5M8 11v2.25"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </svg>
        <svg v-else class="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M12.85 9.88A5.25 5.25 0 0 1 6.12 3.15a5.25 5.25 0 1 0 6.73 6.73Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <button
      type="button"
      class="compact-toggle"
      :aria-label="`${masthead.themeToggle.groupLabel}: ${currentLabel()}`"
      :title="currentLabel()"
      @click="cycleTheme"
    >
      <svg v-if="theme === 'light'" class="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.4" />
        <path
          d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </svg>
      <svg
        v-else-if="theme === 'system'"
        class="icon"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2.75"
          width="12"
          height="8.25"
          rx="1.5"
          stroke="currentColor"
          stroke-width="1.4"
        />
        <path
          d="M5.5 13.25h5M8 11v2.25"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </svg>
      <svg v-else class="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M12.85 9.88A5.25 5.25 0 0 1 6.12 3.15a5.25 5.25 0 1 0 6.73 6.73Z"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.theme-switcher {
  display: inline-flex;
  align-items: center;
}

.segmented {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  height: 2.75rem;
  padding: 0.25rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface-sunken);
  box-sizing: border-box;
}

.segment {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.15rem;
  height: 2.15rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease,
    border-color var(--duration-fast) ease,
    box-shadow var(--duration-fast) ease;
}

.segment:hover {
  color: var(--color-text-strong);
}

.segment.active {
  border-color: var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-strong);
  box-shadow: var(--shadow-tile);
}

.compact-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-strong);
  box-shadow: var(--shadow-tile);
  cursor: pointer;
}

.icon {
  width: 0.95rem;
  height: 0.95rem;
}

@media (max-width: 640px) {
  .segmented {
    display: none;
  }

  .compact-toggle {
    display: inline-flex;
  }
}
</style>
