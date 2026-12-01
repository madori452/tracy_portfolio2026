<script setup>
/**
 * Renders a Figma illustration that is composed of many positioned image layers.
 * Coordinates are in design pixels relative to the art box.
 *
 * layer: { src, x, y, w, h, inset?, mask?, cover? }
 *  - inset: CSS inset string (e.g. "0 -2.16% -3.97% 0") for SVGs whose drawing bleeds
 *           outside their frame (shadows / blurs).
 *  - mask:  clip this layer with the shared `mask` image.
 *  - cover: object-fit cover (bitmaps).
 *  - anim:  額外加在圖層上的 class（由使用端以 :deep() 定義動畫）
 */
const props = defineProps({
  base: { type: String, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  layers: { type: Array, required: true },
  // { src, x, y, w, h } — shared alpha mask, positioned in art coordinates
  mask: { type: Object, default: null },
  clip: { type: Boolean, default: false },
  // layers tagged with `theme` render only when it matches
  theme: { type: String, default: null },
  // 預設 slot 插在第幾個圖層之後（-1 = 不插入），用來把動畫夾在底圖與物件之間
  slotAfter: { type: Number, default: -1 },
})

const visible = (l) => !l.theme || l.theme === props.theme

const px = (n) => `${n}px`

function layerStyle(l) {
  const style = { left: px(l.x), top: px(l.y), width: px(l.w), height: px(l.h) }
  if (l.mask && props.mask) {
    const m = props.mask
    const img = `url("${props.base}/${m.src}")`
    const pos = `${px(m.x - l.x)} ${px(m.y - l.y)}`
    const size = `${px(m.w)} ${px(m.h)}`
    Object.assign(style, {
      maskImage: img,
      WebkitMaskImage: img,
      maskPosition: pos,
      WebkitMaskPosition: pos,
      maskSize: size,
      WebkitMaskSize: size,
      maskRepeat: 'no-repeat',
      WebkitMaskRepeat: 'no-repeat',
    })
  }
  return style
}
</script>

<template>
  <div
    class="art"
    :class="{ clip }"
    :style="{ width: px(width), height: px(height) }"
    aria-hidden="true"
  >
    <template v-for="(l, i) in layers" :key="i">
    <div
      v-if="l.blur && visible(l)"
      class="layer blur"
      :style="{ ...layerStyle(l), background: l.blur }"
    />
    <div v-else-if="!l.blur && visible(l)" class="layer" :class="l.anim" :style="layerStyle(l)">
      <div v-if="l.inset" class="bleed" :style="{ inset: l.inset }">
        <img class="fill" :src="`${base}/${l.src}`" alt="" loading="lazy" />
      </div>
      <img
        v-else
        class="fill"
        :class="{ cover: l.cover }"
        :src="`${base}/${l.src}`"
        alt=""
        loading="lazy"
      />
    </div>
    <slot v-if="i === slotAfter" />
    </template>
    <!-- 疊在所有圖層之上的內容 -->
    <slot name="top" />
  </div>
</template>

<style scoped>
.art {
  position: relative;
  flex-shrink: 0;
}

.art.clip {
  overflow: hidden;
}

.layer {
  position: absolute;
}

.blur {
  filter: blur(9.2px);
}

.fill {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.fill.cover {
  object-fit: cover;
}

.bleed {
  position: absolute;
}
</style>
