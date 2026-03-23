<script setup lang="ts">
import type { Key } from "~/types";

const props = defineProps<{ title: string; keys: Key[][] }>();
const rows = [
  { length: 14, split: 7 },
  { length: 14, split: 7 },
  { length: 12, split: 6 },
  { length: 6, split: 3 },
];

const gutterIndices = new Set(
  rows.reduce<number[]>((acc, row, i) => {
    const rowStart = rows.slice(0, i).reduce((s, r) => s + r.length, 0);
    acc.push(rowStart + row.split);
    return acc;
  }, []),
);
</script>

<template>
  <div class="layer">
    <h2>{{ title }}</h2>
    <div class="keyboard">
      <template v-for="(key, idx) in keys.flat()" :key="idx">
        <div v-if="gutterIndices.has(idx)" class="gutter" />
        <KeyboardKey :class="['key', `keypos-${idx}`]" :text="key" />
      </template>
    </div>
  </div>
</template>

<style scoped>
.layer {
  font-family:
    SFMono-Regular,
    Consolas,
    Liberation Mono,
    Menlo,
    monospace;
  font-size: 14px;
  font-kerning: normal;
  text-rendering: optimizeLegibility;
}

h2 {
  text-align: center;
  color: #dddfe1;
  margin-bottom: 20px;
}

.keyboard {
  display: grid;
  grid-auto-columns: 1fr;
  grid-template-columns: repeat(7, clamp(26px, 5vw, 52px)) 50px repeat(
      7,
      clamp(26px, 5vw, 52px)
    );
  grid-template-rows: repeat(3, 1fr);
  gap: 10px;
  justify-content: center;
}

@media (orientation: landscape) and (hover: none) {
  .layer {
    height: 100dvh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}
</style>
