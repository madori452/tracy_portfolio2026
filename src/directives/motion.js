// Scroll-triggered motion, ref: codepen.io/Kan3an/pen/qEZzbom
// Only opacity / transform are animated, and everything is skipped for
// users who prefer reduced motion.

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// 手機版（≤ 768px）不做捲動淡入，內容直接顯示
const isMobile = () => matchMedia('(max-width: 768px)').matches
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)' // ≈ easeOutExpo

// One shared observer; each element registers what to run when it scrolls into view
const callbacks = new WeakMap()
let observer
function watch(el, fn) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        observer.unobserve(e.target)
        callbacks.get(e.target)?.()
        callbacks.delete(e.target)
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
  )
  callbacks.set(el, fn)
  observer.observe(el)
}
function unwatch(el) {
  observer?.unobserve(el)
  callbacks.delete(el)
}

const FROM = {
  up: 'translateY(40px)',
  down: 'translateY(-24px)',
  left: 'translateX(-50px)',
  scale: 'translateY(30px) scale(0.94)',
  fade: 'none',
}

/**
 * v-reveal               → fade up
 * v-reveal="'left'"      → direction: up | down | left | scale | fade (opacity only)
 * v-reveal="{ from: 'left', delay: 0.15 }"
 *
 * Styles are set inline (and removed afterwards) so they win over component
 * transitions during the reveal and don't interfere with hover effects later.
 */
export const reveal = {
  mounted(el, { value }) {
    if (reduced() || isMobile()) return
    const opts = typeof value === 'string' ? { from: value } : value || {}
    const duration = opts.duration ?? 0.9
    const delay = opts.delay ?? 0

    el.style.opacity = '0'
    el.style.transform = FROM[opts.from] || FROM.up

    watch(el, () => {
      el.style.transition = `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`
      el.style.opacity = ''
      el.style.transform = ''
      setTimeout(() => (el.style.transition = ''), (duration + delay) * 1000 + 50)
    })
  },
  unmounted: unwatch,
}

/**
 * v-count-up on an element whose text contains a number, e.g. "843,533" or "1,900+".
 * Counts from 0 when it scrolls into view, keeping any prefix / suffix.
 */
export const countUp = {
  mounted(el) {
    const match = el.textContent.match(/^(\D*)([\d,]+)(\D*)$/)
    if (!match || reduced()) return
    const [, prefix, digits, suffix] = match
    const target = Number(digits.replace(/,/g, ''))
    const format = (n) => prefix + Math.round(n).toLocaleString('en-US') + suffix

    // reserve the final width so the layout doesn't jump while counting
    el.style.minWidth = `${el.offsetWidth}px`
    el.textContent = format(0)

    watch(el, () => {
      const start = performance.now()
      const DURATION = 2000
      const step = (now) => {
        const p = Math.min(1, (now - start) / DURATION)
        el.textContent = format(target * (1 - Math.pow(2, -10 * p))) // easeOutExpo
        if (p < 1) requestAnimationFrame(step)
        else el.textContent = format(target)
      }
      requestAnimationFrame(step)
    })
  },
  unmounted: unwatch,
}
