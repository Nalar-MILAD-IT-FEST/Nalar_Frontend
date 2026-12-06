import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { Nala } from '@/ui/components/nala/Nala'
import wave from '@/ui/assets/nala/hero/nala-wave.webp'
import turnWave from '@/ui/assets/nala/hero/nala-turn-wave.webp'
import curious from '@/ui/assets/nala/hero/nala-curious.webp'
import turn from '@/ui/assets/nala/hero/nala-turn.webp'
import content from '@/ui/assets/nala/hero/nala-content.webp'
import wow from '@/ui/assets/nala/hero/nala-wow.webp'
import open from '@/ui/assets/nala/hero/nala-open.webp'
import cheer from '@/ui/assets/nala/hero/nala-cheer.webp'
import bye from '@/ui/assets/nala/hero/nala-bye.webp'
import { CLASS_TOTAL, HERO_LINES, HERO_STEPS, MISCONCEPTIONS, TOTAL_PROMPTS } from '@/ui/pages/landing/landingContent'
import type { HeroCard, HeroPose } from '@/ui/pages/landing/landingContent'
import { END, FOCUS, RISE, clamp, frameAt, usePrefersReducedMotion } from '@/ui/pages/landing/useLandingMotion'
import type { HeroFrame as Frame } from '@/ui/pages/landing/useLandingMotion'
import shared from '@/ui/pages/landing/Landing.styles'
import styles from './NalaStory.styles'

const POSES: Record<HeroPose, string> = { wave, 'turn-wave': turnWave, curious, turn, content, wow, open, cheer, bye }
const lead = MISCONCEPTIONS[0]

/**
 * Eases the section's scroll progress every frame (the inertia the reference gets from its smooth scroller) and writes
 * it to CSS variables, so transforms follow the scroll without React. React only hears about a new step or pose.
 */
function useScrollStory(ref: RefObject<HTMLElement | null>, enabled: boolean): Frame {
  const [frame, setFrame] = useState<Frame>(() => frameAt(0))
  useEffect(() => {
    const section = ref.current
    if (!section || !enabled) return
    let current = -1
    let raf = 0
    let shown = frameAt(0)
    const goal = () => {
      const box = section.getBoundingClientRect()
      const run = box.height - window.innerHeight
      return run > 0 ? clamp(-box.top / run) : 0
    }
    const tick = () => {
      const target = goal()
      const previous = current < 0 ? target : current
      current = previous + (target - previous) * 0.14
      const focus = clamp((current - RISE) / (FOCUS - RISE))
      const vars = section.style
      vars.setProperty('--p', current.toFixed(4))
      vars.setProperty('--rise', clamp(current / RISE).toFixed(4))
      vars.setProperty('--focus', focus.toFixed(4))
      vars.setProperty('--story', clamp((current - FOCUS) / (END - FOCUS)).toFixed(4))
      vars.setProperty('--v', clamp((current - previous) * 60, -1, 1).toFixed(3))
      section.dataset.phase = focus > 0.5 ? 'story' : 'intro'
      const next = frameAt(current)
      if (next.step !== shown.step || next.pose !== shown.pose) {
        shown = next
        setFrame(next)
      }
      raf = Math.abs(target - current) > 0.0002 ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      cancelAnimationFrame(raf)
    }
  }, [ref, enabled])
  return frame
}

const cardState = (card: HeroCard, step: number) => {
  const index = HERO_STEPS.findIndex((item) => item.card === card)
  return index === step ? 'on' : index < step ? 'past' : 'next'
}

/** Below the hero: a pinned scroll story where each beat plays Nala's pose keyframes beside the card it explains. */
export function NalaStory() {
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { step, pose } = useScrollStory(section, !reduced)
  const state = (index: number) => index === step ? 'on' : index < step ? 'past' : 'next'

  return <section ref={section} className={styles.hero} data-static={reduced} aria-label="Cara Nala bekerja di kelas">
    <div className={styles.pin}>
      <figure className={styles.figure} aria-label="Animasi saat halaman digulir: Nala menyapa, bertanya, mendengar jawaban siswa, menemukan bukti penalaran, lalu melapor ke guru.">
        <div className={styles.halo} aria-hidden="true">
          <svg viewBox="0 0 360 440" className={styles.arch}>
            <path className={styles.archEcho} d="M8 432V190a172 172 0 0 1 344 0V432" pathLength="100" />
            <path className={styles.archPath} d="M34 432V200a146 146 0 0 1 292 0V432" pathLength="100" />
            <circle className={styles.sun} cx="180" cy="104" r="18" />
          </svg>
        </div>
        <div className={styles.nala} aria-hidden="true">
          <span className={styles.shadow} />
          <span className={styles.float}>
            {(Object.keys(POSES) as HeroPose[]).map((name) => <img key={name} src={POSES[name]} alt="" width={800} height={800} draggable={false} decoding="async" fetchPriority={name === 'wave' ? 'high' : 'low'} className={styles.pose} data-active={name === pose} />)}
          </span>
        </div>
      </figure>

      <div className={`${shared.wrap} ${styles.story}`} aria-hidden="true">
        <div className={styles.caption}>
          <span className={styles.counter}>{String(step + 1).padStart(2, '0')}<small>/ {String(HERO_STEPS.length).padStart(2, '0')}</small></span>
          <p className={styles.display}><span>Nala</span><span className={styles.slot}>{HERO_STEPS.map((item, index) => <span key={item.word} className={styles.word} data-state={state(index)}>{item.word}</span>)}</span></p>
          <p key={step} className={styles.line}>{HERO_STEPS[step].line}</p>
        </div>

        <div className={styles.cards}>
          <div className={`${styles.card} ${styles.ask}`} data-state={cardState('hello', step)}>
            <span className={styles.who}><Nala mood="hello" size={28} head />Nala</span>
            <p className={styles.bubble}>{HERO_LINES.greeting}</p>
          </div>
          <div className={`${styles.card} ${styles.ask}`} data-state={cardState('ask', step)}>
            <div className={styles.askHead}>
              <span className={styles.who}><Nala mood="ask" size={28} head />Nala</span>
              <span className={styles.progress}>
                {Array.from({ length: TOTAL_PROMPTS }, (_, index) => <i key={index} data-on={index < 2} />)}
                <b>Pertanyaan 2 dari {TOTAL_PROMPTS}</b>
              </span>
            </div>
            <p className={styles.bubble}>{HERO_LINES.probe}</p>
          </div>
          <div className={`${styles.card} ${styles.answer}`} data-state={cardState('answer', step)}>
            <span className={styles.answerWho}>Siswa</span>
            <p>{HERO_LINES.answer}</p>
          </div>
          <div className={`${styles.card} ${styles.evidence}`} data-state={cardState('evidence', step)}>
            <div className={styles.evidenceHead}><span>Mekanisme</span><b>3<small>/4</small></b></div>
            <p>“<mark>{HERO_LINES.evidence}</mark>”</p>
            <span className={styles.evidenceFoot}>Bukti dari jawaban ke-2, berubah pikiran</span>
          </div>
          <div className={`${styles.card} ${styles.count}`} data-state={cardState('count', step)}>
            <span className={styles.countNumber}>{lead.count}</span>
            <span><strong>dari {CLASS_TOTAL} siswa</strong>masih berpikir “gaya bisa habis”</span>
          </div>
        </div>

        <ol className={styles.rail}>
          {HERO_STEPS.map((item, index) => <li key={item.word} data-state={state(index)}><b>{String(index + 1).padStart(2, '0')}</b>{item.word}</li>)}
        </ol>
      </div>
    </div>
  </section>
}
