<script setup>
import { computed } from "vue";
import { screens } from "../data/projects";

/**
 * iPhone / iMac mockup with a screenshot, built from the Figma device frames.
 * Width is controlled by the parent (CSS width on the root); height follows the
 * device aspect ratio so it scales responsively.
 */
const props = defineProps({
  kind: { type: String, required: true }, // 'phone' | 'imac'
  screen: { type: String, required: true }, // key in `screens`
  imac: { type: String, default: "framed" }, // 'framed' | 'cover'
  alt: { type: String, default: "" },
  // 放在連結內（例如作品卡片）時設為 false：不顯示影片控制列，避免點擊播放鍵時觸發連結跳頁
  interactive: { type: Boolean, default: true },
});

const s = computed(() => screens[props.screen]);

// 影片螢幕：預設靜音循環自動播放；使用者偏好減少動態效果時改為手動播放
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Figma frame proportions
const aspect = computed(() => {
  if (props.kind === "phone") return "237.738 / 493";
  return props.imac === "cover" ? "453.695 / 368" : "552 / 477";
});

const screenStyle = computed(() => ({
  ...(s.value.box || {}),
  borderRadius: s.value.radius,
  background: s.value.background,
  boxShadow: s.value.shadow,
}));
</script>

<template>
  <div
    class="device"
    :class="[kind, `imac-${imac}`]"
    :style="{ aspectRatio: aspect }"
  >
    <!-- iPhone -->
    <template v-if="kind === 'phone'">
      <div class="phone-screen">
        <video
          v-if="s.video"
          class="screen-video"
          :src="s.video"
          :poster="s.src"
          :aria-label="alt"
          :autoplay="!reducedMotion"
          :controls="reducedMotion && interactive"
          muted
          loop
          playsinline
          preload="metadata"
        />
        <img v-else :src="s.src" :style="s.img" :alt="alt" loading="lazy" />
      </div>
      <div class="phone-shell">
        <div class="phone-bleed">
          <img :src="'assets/works/iphone.png'" alt="" loading="lazy" />
        </div>
      </div>
    </template>

    <!-- iMac -->
    <template v-else>
      <div class="screen" :class="{ front: s.front }" :style="screenStyle">
        <video
          v-if="s.video"
          class="screen-video"
          :style="{ objectFit: s.fit, objectPosition: s.position }"
          :src="s.video"
          :poster="s.src"
          :aria-label="alt"
          :autoplay="!reducedMotion"
          :controls="reducedMotion && interactive"
          muted
          loop
          playsinline
          preload="metadata"
        />
        <img v-else :src="s.src" :style="s.img" :alt="alt" loading="lazy" />
      </div>
      <div class="imac-frame">
        <img :src="'assets/works/imac.png'" alt="" loading="lazy" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.device {
  position: relative;
  width: 100%;
}

img {
  position: absolute;
}

/* ── iPhone (237.738 × 493) ───────────────────────────── */
.phone-screen {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  overflow: hidden;
}

.phone-shell {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 1.72%; /* 4.09 / 237.738 */
  width: 95.82%; /* 227.808 / 237.738 */
}

.phone-bleed {
  position: absolute;
  inset: -3.85% -8.71% -4.04% -8.38%;
}

.phone-bleed img {
  inset: 0;
  width: 100%;
  height: 100%;
}

/* ── iMac ─────────────────────────────────────────────── */
.screen-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.screen {
  position: absolute;
  overflow: hidden;
  z-index: 0;
}

.screen.front {
  z-index: 2;
}

.imac-frame {
  position: absolute;
  z-index: 1;
  overflow: hidden;
}

.imac-framed .imac-frame {
  inset: 4.82% 4.72% 4.61% 4.71%;
}

.imac-framed .imac-frame img {
  top: 0.04%;
  left: -1.43%;
  width: 102.77%;
  height: 100%;
}

.imac-cover .imac-frame {
  inset: 0;
}

.imac-cover .imac-frame img {
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
