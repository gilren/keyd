<script setup lang="ts">
import { useSwipe } from "@vueuse/core";
import type { Key } from "~/types";

const props = defineProps<{ layers: [string, Key[][]][] }>();

const currentIndex = ref(0);
const wrapperRef = useTemplateRef("wrapper");

useSwipe(wrapperRef, {
  onSwipeEnd(_, direction) {
    if (direction === "left") {
      currentIndex.value = Math.min(
        currentIndex.value + 1,
        props.layers.length - 1,
      );
    } else if (direction === "right") {
      currentIndex.value = Math.max(currentIndex.value - 1, 0);
    }
  },
});

const currentLayer = computed(() => props.layers[currentIndex.value]);

const isTouchDevice = computed(() => {
  if (!import.meta.client) return false;
  return window.matchMedia("(pointer: coarse)").matches;
});
</script>

<template>
  <template v-if="isTouchDevice">
    <div class="container">
      <div class="layer-wrapper" ref="wrapper">
        <KeyboardLayer
          v-if="currentLayer"
          :title="currentLayer[0]"
          :keys="currentLayer[1]"
        />
      </div>
    </div>
  </template>
  <template v-else>
    <div class="container">
      <section v-for="[name, keys] in layers" :key="name">
        <KeyboardLayer :title="name" :keys="keys" />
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
