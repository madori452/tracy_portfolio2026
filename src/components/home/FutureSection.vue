<script setup>
import BlurBlobs from "../BlurBlobs.vue";
import { useLocale } from "../../composables/useLocale";
import { emphasisParts as parts } from "../../utils/emphasis";

const { t } = useLocale();
</script>

<template>
  <section class="future" id="future">
    <BlurBlobs />
    <div class="glow" aria-hidden="true">
      <div class="glow-rot">
        <img :src="'assets/about/future-glow.png'" alt="" />
      </div>
    </div>
    <div class="container inner">
      <h2 v-reveal="'down'" class="section-title">About Future</h2>
      <div v-reveal="{ delay: 0.1 }" class="text">
        <p v-for="(para, i) in t('future')" :key="i">
          <template v-for="(line, j) in para" :key="j"
            ><br v-if="j" /><template v-for="(p, k) in parts(line)" :key="k"
              ><strong v-if="p.em" class="em">{{ p.text }}</strong
              ><template v-else>{{ p.text }}</template></template
            ></template
          >
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.future {
  position: relative;
  overflow: hidden;
  padding: 100px 0;
  background: var(--c-bg);
}

.glow {
  position: absolute;
  left: calc(50% - 720px + 304.78px);
  top: -108.6px;
  width: 870.321px;
  height: 676.096px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.glow-rot {
  flex: none;
  width: 385.941px;
  height: 780.488px;
  transform: rotate(65.37deg);
  filter: blur(100.432px);
  opacity: 0.45;
}

.glow-rot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
}

.inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.text {
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 35px;
  text-align: center;
  font-size: 20px;
  line-height: 1.75;
  letter-spacing: 0.4px;
}

@media (max-width: 900px) {
  .text {
    font-size: 17px;
    text-align: left;
  }
  .text br {
    display: none;
  }
}
@media (max-width: 768px) {
  .future {
    padding: 52px 0;
  }
}

/* 手機版隱藏大面積 filter: blur(100px) 光暈（模糊範圍外擴後的圖層非常吃記憶體），
   背景色彩由 BlurBlobs 提供 */
@media (max-width: 768px) {
  .glow {
    display: none;
  }
}
</style>
