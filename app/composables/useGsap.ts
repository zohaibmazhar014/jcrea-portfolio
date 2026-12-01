import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function useGsap() {
  if (import.meta.client && !registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }

  return { gsap, ScrollTrigger }
}

type RevealOptions = {
  y?: number
  duration?: number
  stagger?: number
  start?: string
  delay?: number
}

/**
 * Animate children marked with [data-animate] when the section enters view.
 */
export function useSectionReveal(
  root: Ref<HTMLElement | null>,
  options: RevealOptions = {}
) {
  const { gsap } = useGsap()
  let ctx: ReturnType<typeof gsap.context> | null = null

  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const {
      y = 48,
      duration = 0.9,
      stagger = 0.12,
      start = 'top 82%',
      delay = 0
    } = options

    ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-animate]', root.value!)
      if (!items.length) return

      gsap.set(items, { opacity: 0, y })

      items.forEach((item, index) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration,
          delay: delay + index * stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start,
            once: true
          }
        })
      })
    }, root.value)
  })

  onUnmounted(() => {
    ctx?.revert()
  })
}

/**
 * One-shot entrance timeline for the hero (no scroll needed).
 */
export function useHeroIntro(root: Ref<HTMLElement | null>) {
  const { gsap } = useGsap()
  let ctx: ReturnType<typeof gsap.context> | null = null

  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('[data-hero="badge"]', { opacity: 0, y: 18, duration: 0.55 })
        .from('[data-hero="title"] > *', { opacity: 0, y: 36, duration: 0.7, stagger: 0.12 }, '-=0.25')
        .from('[data-hero="arch"]', { scale: 0.72, opacity: 0, duration: 0.9, ease: 'power2.out' }, '-=0.55')
        .from('[data-hero="portrait"]', { y: 60, opacity: 0, duration: 1 }, '-=0.7')
        .from('[data-hero="cta"]', { y: 24, opacity: 0, duration: 0.55 }, '-=0.45')
        .from('[data-hero="side"]', { opacity: 0, y: 20, duration: 0.55, stagger: 0.1 }, '-=0.35')
    }, root.value)
  })

  onUnmounted(() => {
    ctx?.revert()
  })
}
