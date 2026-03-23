<script setup>
import { Capacitor } from "@capacitor/core";
import { ScreenOrientation } from "@capacitor/screen-orientation";

const isNative = Capacitor.isNativePlatform();

onMounted(async () => {
  if (!isNative) return;
  await ScreenOrientation.lock({ orientation: "landscape" });
});
</script>

<template>
  <main>
    <Keyboard />
  </main>
</template>
