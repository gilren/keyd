<script setup lang="ts">
import { Capacitor } from "@capacitor/core";
import { ScreenOrientation } from "@capacitor/screen-orientation";
import yaml from "js-yaml";
import type { KeyboardConfig } from "~/types";

const isNative = Capacitor.isNativePlatform();

const { data } = await useFetch(
  "https://raw.githubusercontent.com/gilren/qmk-config/refs/heads/main/corne_keymap.yaml",
  {
    transform: (text: string) => yaml.load(text) as KeyboardConfig,
    server: false,
  },
);

const layers = computed(() => Object.entries(data?.value?.layers ?? {}));

onMounted(async () => {
  if (!isNative) return;
  await ScreenOrientation.lock({ orientation: "landscape" });
});
</script>

<template>
  <main>
    <ClientOnly>
      <KeyboardViewer :layers="layers" />
    </ClientOnly>
  </main>
</template>
