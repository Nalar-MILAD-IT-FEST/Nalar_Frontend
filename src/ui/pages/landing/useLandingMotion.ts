import { useEffect, useState, useSyncExternalStore } from 'react'
import type { RefObject } from 'react'
import { HERO_STEPS } from '@/ui/pages/landing/landingContent'
import type { HeroPose } from '@/ui/pages/landing/landingContent'

const reducedQuery = '(prefers-reduced-motion: reduce)'
const canMatch = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function'
const canObserve = () => typeof IntersectionObserver !== 'undefined'

function subscribeReduced(onChange: () => void): () => void {
  if (!canMatch()) return () => {}
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReduced, () => canMatch() && window.matchMedia(reducedQuery).matches, () => false)
}

/** True once the element has scrolled into view; stays true. Without an observer it is visible from the start. */
export function useInViewOnce(ref: RefObject<Element | null>, rootMargin = '0px 0px -15% 0px'): boolean {
  const [inView, setInView] = useState(() => !canObserve())
  useEffect(() => {
    const element = ref.current
    if (inView || !element || !canObserve()) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin, inView])
  return inView
}

/** The id of the section crossing the reading line, for the page navigation. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!canObserve()) return
    const observer = new IntersectionObserver((entries) => {
      const crossing = entries.find((entry) => entry.isIntersecting)
      if (crossing) setActive(crossing.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [ids])
  return active
}

/** Index of the list item crossing the middle of the viewport. */
export function useActiveIndex(ref: RefObject<HTMLElement | null>, selector: string): number {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const root = ref.current
    if (!root || !canObserve()) return
    const items = [...root.querySelectorAll<HTMLElement>(selector)]
    const observer = new IntersectionObserver((entries) => {
      const crossing = entries.find((entry) => entry.isIntersecting)
      if (crossing) setActive(items.indexOf(crossing.target as HTMLElement))
    }, { rootMargin: '-45% 0px -45% 0px' })
    for (const item of items) observer.observe(item)
    return () => observer.disconnect()
  }, [ref, selector])
  return active
}

// The pinned scroll, as a fraction of its run: Nala climbs into frame until RISE, the story fades in until FOCUS, the steps share the span up to END, and Nala waves goodbye in what is left.
export const RISE = 0.04
export const FOCUS = 0.08
export const END = 0.95
export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export interface HeroFrame { step: number; pose: HeroPose }

export function frameAt(progress: number): HeroFrame {
  if (progress >= END) return { step: HERO_STEPS.length - 1, pose: 'bye' }
  const story = clamp((progress - FOCUS) / (END - FOCUS)) * HERO_STEPS.length
  const step = Math.min(HERO_STEPS.length - 1, Math.floor(story))
  const { poses } = HERO_STEPS[step]
  return { step, pose: poses[Math.min(poses.length - 1, Math.floor((story - step) * poses.length))] }
}
