<script setup>
import BlurBlobs from "../BlurBlobs.vue";
import { computed } from "vue";
import LayeredArt from "../LayeredArt.vue";
import { useLocale } from "../../composables/useLocale";
import { emphasisParts as parts } from "../../utils/emphasis";
import {
  skillFrontEnd,
  skillGis,
  skillKeyboard,
  skillAi,
} from "../../data/illustrations";

const { t } = useLocale();

// Card titles and art are shared; subtitle / items come from the locale messages
const cards = [
  { title: "FrontEnd", art: skillFrontEnd },
  { title: "Web UI & GIS", art: skillGis },
  { title: "Engineering & Tools", art: skillKeyboard },
  { title: "AI & Design Workflow", art: skillAi, tight: true },
];
const skills = computed(() =>
  cards.map((c, i) => ({ ...c, ...t("about.skills")[i] })),
);
</script>

<template>
  <section class="about" id="about">
    <BlurBlobs />
    <div class="glow" aria-hidden="true">
      <div class="glow-rot"><img :src="'assets/about/glow.png'" alt="" /></div>
    </div>

    <div class="container inner">
      <h2 v-reveal="'down'" class="section-title">{{ t("about.title") }}</h2>

      <div class="intro">
        <div v-reveal class="bio">
          <p v-for="(para, i) in t('about.bio')" :key="i">
            <template v-for="(line, j) in para" :key="j"
              ><br v-if="j" /><template v-for="(p, k) in parts(line)" :key="k"
                ><strong v-if="p.em" class="em">{{ p.text }}</strong
                ><template v-else>{{ p.text }}</template></template
              ></template
            >
          </p>
        </div>
        <div v-reveal="{ from: 'scale', delay: 0.15 }" class="pic">
          <div class="photo">
            <img :src="'assets/about/photo.png'" :alt="t('about.photoAlt')" />
            <span class="photo-tint" />
          </div>
        </div>
      </div>

      <h2 v-reveal="'down'" class="section-title" id="skills">Skills</h2>

      <div class="skills">
        <article
          v-for="(s, i) in skills"
          :key="s.title"
          v-reveal="{ delay: i * 0.1 }"
          class="card"
        >
          <h3 class="card-title">{{ s.title }}</h3>
          <p class="card-sub">{{ s.subtitle }}</p>
          <div class="card-body">
            <ul class="list" :class="{ tight: s.tight }">
              <li v-for="item in s.items" :key="item">{{ item }}</li>
            </ul>
            <LayeredArt
              class="card-art"
              base="assets/about"
              :width="s.art.width"
              :height="s.art.height"
              :layers="s.art.layers"
              :mask="s.art.mask"
            />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
  padding: 120px 0;
  background: var(--c-bg);
}

.glow {
  position: absolute;
  left: calc(50% - 720px + 151px);
  top: 105px;
  width: 1232.596px;
  height: 1478.295px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.glow-rot {
  position: relative;
  flex: none;
  width: 656.623px;
  height: 1327.887px;
  transform: rotate(30deg);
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
  gap: 64px;
}

.intro {
  display: flex;
  gap: 60px;
  align-items: flex-start;
  justify-content: center;
}

.bio {
  width: 676px;
  padding-bottom: 64px;
  font-size: 20px;
  line-height: 1.75;
  letter-spacing: 0.4px;
}

.pic {
  position: relative;
  width: 367px;
  height: 330px;
  flex-shrink: 0;
}

/* circular crop = Figma mask (287px circle) */
.photo {
  position: absolute;
  left: 40px;
  top: 21px;
  width: 287px;
  height: 287px;
  border-radius: 50%;
  overflow: hidden;
}

.photo img {
  position: absolute;
  left: -0.02%;
  top: -12.92px;
  width: 100.04%;
  height: 312.83px;
}

.photo-tint {
  position: absolute;
  inset: 0;
  background: rgba(248, 248, 248, 0.07);
}

.skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 536px));
  justify-content: start;
  gap: 64px 63px;
}

.card {
  min-height: 428px;
  padding: 40px 32px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: var(--c-surface);
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(131, 30, 210, 0.1);
}

.card-title {
  font-family: var(--font-en);
  font-size: 22px;
  line-height: 1.25;
}

.card-sub {
  font-weight: 700;
  font-size: 18px;
  line-height: 1.5;
}

.card-body {
  display: flex;
  align-items: center;
  gap: 10px;
}

.list {
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 18px;
  line-height: 1.75;
  letter-spacing: 0.36px;
}

.list.tight {
  line-height: 1.5;
}

@media (max-width: 1200px) {
  .intro {
    justify-content: flex-start;
  }
  .skills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }
}

@media (max-width: 900px) {
  .about {
    padding: 80px 0;
  }
  .intro {
    flex-direction: column-reverse;
    gap: 16px;
  }
  .bio {
    width: auto;
    padding-bottom: 0;
    font-size: 17px;
  }
  .bio br {
    display: none;
  }
  .skills {
    grid-template-columns: 1fr;
  }
  .card {
    min-height: 0;
  }
}

/* 手機：照片等比縮小為 60%（287px → 172px） */
@media (max-width: 768px) {
  .pic {
    width: 220px;
    height: 198px;
  }
  .photo {
    left: 24px;
    top: 13px;
    width: 172px;
    height: 172px;
  }
  .photo img {
    top: -7.75px;
    height: 187.7px;
  }
  .inner {
    gap: 36px;
  }
}

@media (max-width: 480px) {
  .card-body {
    flex-direction: column;
    align-items: flex-start;
  }
  .card-art {
    align-self: center;
  }
}
</style>
