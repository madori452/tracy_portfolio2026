// Layer data for the isometric illustrations, transcribed from the Figma file.
// All coordinates are design pixels relative to each illustration box.

const KEY = '0 -3.49% -6.57% -2.78%'

// ── Hero: monitor + Figma cylinder + keyboard (box 787 × 633) ────────────────
// Light and dark use identical geometry with different asset sets.
const heroKeys = [
  [407.47, 442.18], [428.22, 453.92], [451.28, 464.3], [474.34, 475.83],
  [385.23, 453.48], [406.31, 464.3], [365.63, 465.01], [385.56, 475.83],
  [429.37, 474.68], [452.43, 486.21], [474.34, 496.58], [452.43, 508.11],
  [518.15, 497.74], [496.24, 508.11], [474.34, 519.64],
].map(([x, y]) => ({ src: 'key.svg', x, y, w: 31.462, h: 25.098, inset: KEY, mask: true, anim: 'anim-type-key' }))

export const hero = {
  width: 787,
  height: 633,
  mask: { src: 'front-mask.svg', x: 351.55, y: 440.33, w: 208.107, h: 103.353 },
  layers: [
    { src: 'union.svg', x: -639, y: -354, w: 2160.243, h: 1159.554 },
    { src: 'c3.svg', x: 343.42, y: 285.95, w: 372.578, h: 202.919, inset: '0 -2.16% -3.97% 0' },
    { src: 'g2898.svg', x: 300.24, y: 112.43, w: 231.076, h: 269.785 },
    { src: 'c2.svg', x: 462.81, y: 377.99, w: 122.213, h: 108.225, inset: '0 0 -13.35% -0.25%' },
    { src: 'bottom.svg', x: 338.29, y: 447.94, w: 235.202, h: 119.907, inset: '-10.03% 0.55% -10.03% 2.87%' },
    { src: 'vector1.svg', x: 486.44, y: 522.87, w: 215.602, h: 102.625, inset: '-7.81% -3.72%' },
    { src: 'subtract.svg', x: 335.98, y: 432.44, w: 242.12, h: 119.267 },
    { src: 'right.svg', x: 491.63, y: 508.51, w: 86.471, h: 61.884 },
    { src: 'front.svg', x: 335.98, y: 474.88, w: 156.225, h: 94.738 },
    { src: 'front2.svg', x: 421.3, y: 430.11, w: 142.966, h: 89.93, mask: true },
    { src: 'right1.svg', x: 347.51, y: 426.65, w: 74.942, h: 62.259, mask: true },
    ...heroKeys.slice(0, 4),
    { src: 'key-accent.svg', x: 496.24, y: 486.21, w: 31.462, h: 25.098, inset: KEY, mask: true, anim: 'anim-key' },
    ...heroKeys.slice(4, 10),
    { src: 'key-space.svg', x: 408.62, y: 486.21, w: 55.342, h: 36.894, mask: true, anim: 'anim-type-key' },
    ...heroKeys.slice(10),
    { src: 'g2926.svg', x: -38, y: 197, w: 283.142, h: 346.921, inset: '0 -1.41% -0.73% -0.38%', anim: 'anim-float-figma' },
    // soft blur patches hiding the edges of the union background
    { blur: '#f0f0f1', theme: 'light', x: -39, y: -15, w: 136, h: 56 },
    { blur: '#eeeaf1', theme: 'light', x: -64, y: 362, w: 108, h: 56 },
    { blur: '#eeecf1', theme: 'light', x: 732, y: 182, w: 93, h: 56 },
    { blur: '#0d0f2a', theme: 'dark', x: -39, y: -15, w: 136, h: 56 },
    { blur: '#140e35', theme: 'dark', x: -63, y: 360, w: 136, h: 56 },
    { blur: '#19103e', theme: 'dark', x: 720, y: 187, w: 84, h: 39 },
    { blur: '#19103e', theme: 'dark', x: 716, y: 406, w: 84, h: 39 },
    // Figma reports this group as 346×262, but its visible children span 52.48×39.98 at (594.46, 263)
    { src: 'g37204.svg', x: 594.46, y: 263, w: 52.477, h: 39.981, inset: '0 -8.75% -11.48% -2.03%', anim: 'anim-float-a' },
    { src: 'g37241.svg', x: 219, y: 201, w: 52.477, h: 39.981, inset: '0 -8.75% -11.48% -2.03%', anim: 'anim-float-b' },
  ],
}

// ── Skill cards ─────────────────────────────────────────────────────────────
export const skillFrontEnd = {
  width: 196,
  height: 210,
  layers: [
    { src: 'c3.svg', x: 23.74, y: 96.88, w: 171.715, h: 112.4, inset: '0 -2.6% -3.97% 0' },
    { src: 'g2898.svg', x: 0, y: 0, w: 129.013, h: 150.625 },
  ],
}

export const skillGis = {
  width: 219,
  height: 217,
  layers: [{ src: 'g2905.svg', x: 0, y: 0, w: 218.589, h: 217, inset: '0 -2.37% -2.39% 0' }],
}

// Keyboard — keys are positioned inside an inner grid at (21.26, 7.0)
const SK = '0 -3.41% -6.47% -2.7%'
const kx = 21.26
const ky = 7.0
const skillKey = (x, y, src = 'key.svg') => ({
  src, x: kx + x, y: ky + y, w: 22.562, h: 17.998, inset: SK, mask: true,
})

export const skillKeyboard = {
  width: 236,
  height: 133,
  mask: { src: 'front-mask.svg', x: 11.16, y: 5.67, w: 149.237, h: 74.119 },
  layers: [
    { src: 'bottom.svg', x: 1.65, y: 11.13, w: 168.667, h: 85.987, inset: '-9.93% 0.55% -9.93% 2.84%' },
    { src: 'vector1.svg', x: 107.51, y: 71.23, w: 128, h: 61, inset: '-9.33% -4.45%' },
    { src: 'subtract.svg', x: 0, y: 0, w: 173.628, h: 85.541 },
    { src: 'right.svg', x: 111.62, y: 54.57, w: 62.01, h: 44.378 },
    { src: 'front.svg', x: 0, y: 30.45, w: 112.032, h: 67.938 },
    { src: 'front2.svg', x: 61.18, y: -1.65, w: 102.523, h: 64.491, mask: true },
    { src: 'right1.svg', x: 8.27, y: -4.13, w: 53.742, h: 44.647, mask: true },
    skillKey(30, 0), skillKey(44.89, 8.42), skillKey(61.42, 15.86), skillKey(77.96, 24.13),
    skillKey(93.67, 31.57, 'key-accent.svg'),
    skillKey(14.06, 8.11), skillKey(29.18, 15.86), skillKey(0, 16.37), skillKey(14.29, 24.13),
    skillKey(45.71, 23.31), skillKey(62.25, 31.57),
    { src: 'key-space.svg', x: kx + 30.83, y: ky + 31.57, w: 39.686, h: 26.458, mask: true },
    skillKey(77.96, 39.01), skillKey(62.25, 47.28), skillKey(109.38, 39.84),
    skillKey(93.67, 47.28), skillKey(77.96, 55.55),
  ],
}

// AI — two test tubes; the second is offset and uses its own tinted layers
function tube(ox, oy, t) {
  const L = (src, x, y, w, h, extra = {}) => ({ src, x: ox + x, y: oy + y, w, h, ...extra })
  const bubble = (x, y, w, h) => L('bubble.png', x, y, w, h, { cover: true })
  return [
    L('v241.svg', 0, 105.18, 134.067, 64.061, { inset: '-15.89% -7.59%' }),
    L('e288.svg', 4.57, 102.44, 47.561, 27.439, { inset: '-16.62% -9.59%' }),
    L('e287.svg', 0.91, 98.78, 54.878, 31.098),
    L('e286.svg', 0.91, 89.63, 54.878, 31.098),
    L(t.glow, 11.89, 95.12, 32.927, 16.463, { inset: '-55.41% -27.7%' }),
    L(t.liquid, 5.99, 53.2, 45.35, 56.935),
    L(t.surface, 5.99, 36.59, 45.35, 25.914),
    bubble(22.87, 89.63, 10.877, 10.976),
    bubble(33.84, 75, 7.251, 7.317),
    bubble(11.89, 80.49, 7.251, 7.317),
    bubble(13.72, 51.22, 7.251, 7.317),
    bubble(30.18, 58.54, 7.251, 7.317),
    bubble(30.18, 42.07, 3.626, 3.659),
    L('r307.svg', 5.99, 12.96, 45.35, 97.179),
    L(t.rim, 5.99, 0, 45.35, 25.914),
  ]
}

export const skillAi = {
  width: 184,
  height: 205,
  layers: [
    ...tube(0, 0, { glow: 'e289.svg', liquid: 'r308.svg', surface: 'e285.svg', rim: 'e249.svg' }),
    ...tube(49.39, 34.76, { glow: 'e290.svg', liquid: 'r309.svg', surface: 'e291.svg', rim: 'e250.svg' }),
  ],
}
