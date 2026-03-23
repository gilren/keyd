<script setup lang="ts">
import yaml from "js-yaml";
import type { KeyboardConfig } from "~/types";

const { data } = await useFetch<KeyboardConfig>(
  "https://raw.githubusercontent.com/gilren/qmk-config/refs/heads/main/corne_keymap.yaml",
  {
    transform: (text) => yaml.load(text) as KeyboardConfig,
    server: false,
  },
);

const layers = computed(() => Object.entries(data?.value?.layers ?? {}));

const currentIndex = ref(0);

const { onTouchStart, onTouchEnd } = useSwipe(
  () =>
    (currentIndex.value = Math.min(
      currentIndex.value + 1,
      layers.value.length - 1,
    )),
  () => (currentIndex.value = Math.max(currentIndex.value - 1, 0)),
);

const currentLayer = computed(() => layers.value[currentIndex.value]);

const isTouchDevice = computed(() => {
  if (!import.meta.client) return false;
  return window.matchMedia("(pointer: coarse)").matches;
});
</script>

<template>
  <template v-if="isTouchDevice">
    <div class="container" @touchstart="onTouchStart" @touchend="onTouchEnd">
      <Layer
        v-if="currentLayer"
        :title="currentLayer[0]"
        :keys="currentLayer[1]"
      />
    </div>
  </template>
  <template v-else>
    <div class="container">
      <section v-for="(keys, key) in data?.layers" :key="key">
        <Layer :title="key" :keys="keys" />
      </section>
    </div>
  </template>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  color-scheme: light dark;
}

body {
  background: #24292e;
}

.container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding-inline: 20px;
}

section {
  padding-block: 40px;
}
</style>
