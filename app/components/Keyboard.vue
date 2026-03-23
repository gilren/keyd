<script setup lang="ts">
import yaml from "js-yaml";
import type { KeyboardConfig } from "~/types";

const { data } = await useFetch<KeyboardConfig>(
  "https://raw.githubusercontent.com/gilren/qmk-config/refs/heads/main/corne_keymap.yaml",
  {
    transform: (text) => yaml.load(text) as KeyboardConfig,
  },
);
</script>

<template>
  <!-- TODO: clean up optional chaining -->
  <section v-for="(keys, key) in data?.layers" :key="key">
    <Layer :title="key" :keys="keys" />
  </section>
</template>

<style>
body {
  padding: 0;
  margin: 0;
  background: #24292e;
}

.layer {
  margin-block: 20px;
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
</style>
