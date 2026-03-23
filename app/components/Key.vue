<script setup lang="ts">
import SvgIcon from "@jamescoyle/vue-icon";

const props = defineProps<{ text: Key }>();

import {
  mdiAppleKeyboardControl,
  mdiAppleKeyboardOption,
  mdiAppleKeyboardShift,
  mdiArrowDown,
  mdiArrowLeft,
  mdiArrowRight,
  mdiArrowUp,
  mdiBackspaceOutline,
  mdiBackspaceReverseOutline,
  mdiContentCopy,
  mdiContentCut,
  mdiContentPaste,
  mdiFormatVerticalAlignBottom,
  mdiFormatVerticalAlignTop,
  mdiKeyboardSpace,
  mdiKeyboardTab,
  mdiMonitorScreenshot,
  mdiPlay,
  mdiRedo,
  mdiStop,
  mdiUndo,
  mdiVolumeMinus,
  mdiVolumeMute,
  mdiVolumePlus,
} from "@mdi/js";
import type { Key } from "~/types";

const mdiMap: Record<string, string> = {
  "$$mdi:apple-keyboard-option$$": mdiAppleKeyboardOption,
  "$$mdi:apple-keyboard-control$$": mdiAppleKeyboardControl,
  "$$mdi:apple-keyboard-shift$$": mdiAppleKeyboardShift,
  "$$mdi:volume-plus$$": mdiVolumePlus,
  "$$mdi:volume-minus$$": mdiVolumeMinus,
  "$$mdi:volume-mute$$": mdiVolumeMute,
  "$$mdi:keyboard-space$$": mdiKeyboardSpace,
  "$$mdi:keyboard-tab$$": mdiKeyboardTab,
  "$$mdi:backspace-outline$$": mdiBackspaceOutline,
  "$$mdi:backspace-reverse-outline$$": mdiBackspaceReverseOutline,
  "$$mdi:monitor-screenshot$$": mdiMonitorScreenshot,
  "$$mdi:redo$$": mdiRedo,
  "$$mdi:undo$$": mdiUndo,
  "$$mdi:content-paste$$": mdiContentPaste,
  "$$mdi:content-copy$$": mdiContentCopy,
  "$$mdi:content-cut$$": mdiContentCut,
  "$$mdi:arrow-left$$": mdiArrowLeft,
  "$$mdi:arrow-right$$": mdiArrowRight,
  "$$mdi:arrow-up$$": mdiArrowUp,
  "$$mdi:arrow-down$$": mdiArrowDown,
  "$$mdi:format-vertical-align-bottom$$": mdiFormatVerticalAlignBottom,
  "$$mdi:format-vertical-align-top$$": mdiFormatVerticalAlignTop,
  "$$mdi:play$$": mdiPlay,
  "$$mdi:stop$$": mdiStop,
};

const isString = (key: Key): key is string => typeof key === "string";
const isMod = (key: Key): key is { t: string; h: string } =>
  typeof key === "object" && "t" in key;
const isSpecial = (key: Key): key is { type: string } =>
  typeof key === "object" && "type" in key;

function getMdiIcon(key: Key) {
  const str = isMod(key) ? key.t : key;
  if (!str) return null;
  return mdiMap[str] ?? null;
}

const iconPath = computed(() => getMdiIcon(props.text));
</script>

<template>
  <div :class="isSpecial(text) ? text.type : null">
    <svg-icon
      v-if="iconPath"
      type="mdi"
      :path="iconPath"
      size="14"
      class="key-icon"
    />
    <template v-else>
      <span v-if="isString(text)" class="key-text">{{ text }}</span>
      <span v-else-if="isMod(text)" class="key-text tap">{{ text.t }}</span>
    </template>
    <span v-if="isMod(text)" class="key-text hold">
      <svg-icon
        v-if="getMdiIcon(text.h)"
        type="mdi"
        :path="getMdiIcon(text.h)"
        class="key-icon"
      />
      <span v-else>
        {{ text.h }}
      </span>
    </span>
  </div>
</template>
<style scoped>
.key {
  --key-bg: #dddfe1;
  --key-border: #c9cccf;
  --key-overlay: #f6f8fa;
  --key-held-bg: #d4c4c4;
  --key-held-overlay: #fdd;

  --key-radius: 10px;
  --key-thumb-height: 80px;
  --transform-col-3: translate(0, -10px);
  --transform-col-4: translate(0, -15px);
  --transform-col-5: translate(0, -10px);
  --transform-col-6: translate(0, -5px);
  --transform-outer: translate(0, 26px);
  --transform-thumb-left: rotate(-30deg) translate(-5px, 0);
  --transform-thumb-right: rotate(30deg) translate(5px, 0);
  --transform-thumb-angle-left: rotate(-15deg);
  --transform-thumb-angle-right: rotate(15deg);
  --transform-thumb-edge: translate(0, -10px);

  background: var(--key-bg);

  border-radius: var(--key-radius);
  display: grid;
  place-content: center;
  position: relative;
  border: 1px solid var(--key-border);
  color: black;
  text-align: center;
  aspect-ratio: 1/1;

  &::after {
    content: "";
    background: var(--key-overlay);
    transform: translateY(-3px) scale(0.78);
    border-radius: var(--key-radius);
    inset: 0;

    position: absolute;
    pointer-events: none;
  }
}

svg {
  position: relative;
  z-index: 2;
}

.key,
.combo {
  border: 1px solid var(--key-border);
}

.key-text {
  font-weight: bold;
  border: white;
  position: relative;
  z-index: 2;
}

/* ── Column offsets (stagger) ─────────────────────────── */

/* col 3 — slight raise */
.keypos-2,  .keypos-16, .keypos-30, /* left  */
.keypos-11, .keypos-25, .keypos-37 /* right */ {
  transform: var(--transform-col-3);
}

/* col 4 — deepest raise */
.keypos-3,  .keypos-17, .keypos-31, /* left  */
.keypos-10, .keypos-24, .keypos-36  /* right */ {
  transform: var(--transform-col-4);
}

/* col 5 — slight raise */
.keypos-4,  .keypos-18, .keypos-32, /* left  */
.keypos-9,  .keypos-23, .keypos-35  /* right */ {
  transform: var(--transform-col-5);
}

/* col 6 — slight raise */
.keypos-5,  .keypos-19, .keypos-33, /* left  */
.keypos-8,  .keypos-22, .keypos-34  /* right */ {
  transform: var(--transform-col-6);
}

/* ── Extra outer keys (ex2) — drop down ──────────────── */
.keypos-6, .keypos-7,   /* left  extra */
.keypos-20, .keypos-21  /* right extra */ {
  transform: var(--transform-outer);
}

/* ── Grid column anchors ─────────────────────────────────
 * Position specific keys at grid boundaries              */
.keypos-28 {
  grid-column-start: 1;
}
.keypos-34 {
  grid-column-start: 10;
}
.keypos-40 {
  grid-column-start: 5;
}
.keypos-43 {
  grid-column-start: 0;
}

/* ── Position adjustments ───────────────────────────────
 * Fine-tune specific key positions                       */
.keypos-40,
.keypos-45 {
  transform: var(--transform-thumb-edge);
}

/* ── Thumb cluster layout ───────────────────────────────
 * Rotated angles and extended height for ergonomics      */
.keypos-41 {
  transform: var(--transform-thumb-angle-right);
}

.keypos-42 {
  transform: var(--transform-thumb-right);
  grid-row: span 2;
  aspect-ratio: unset;
  height: var(--key-thumb-height);
}

.keypos-43 {
  transform: var(--transform-thumb-left);
  grid-row: span 2;
  aspect-ratio: unset;
  height: var(--key-thumb-height);
}
.keypos-44 {
  transform: var(--transform-thumb-angle-left);
}

.key.held {
  background: var(--key-held-bg);
  &::after {
    background: var(--key-held-overlay);
  }
}

.hold {
  font-size: 10px;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  text-align: center;
  transform: translateY(2px);

  svg {
    width: 10px;
    height: 10px;
  }
}
</style>
