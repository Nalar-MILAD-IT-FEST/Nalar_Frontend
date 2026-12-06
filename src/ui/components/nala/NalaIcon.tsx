import type { CSSProperties } from 'react'
import { iconPaths, type IconName } from '@/ui/components/icon/iconPaths'

// An icon-grade Nala: the supplied mascot simplified to a head that stays readable from 28px (labels) to 44px (tiles).
// The expression carries the feeling; the corner badge (drawn from the shared icon geometry) carries the meaning.
type Eyes = 'open' | 'happy' | 'soft' | 'up' | 'down' | 'wow'
type Brows = 'curious' | 'worried'
type Tone = 'primary' | 'success' | 'accent' | 'danger' | 'muted' | 'misconception'
interface Variant { eyes: Eyes; brows?: Brows; badge: IconName; tone: Tone }

const variants = {
  done: { eyes: 'happy', badge: 'check', tone: 'success' },
  idea: { eyes: 'up', badge: 'idea', tone: 'accent' },
  changed: { eyes: 'wow', badge: 'refresh', tone: 'primary' },
  verify: { eyes: 'open', brows: 'curious', badge: 'search', tone: 'muted' },
  book: { eyes: 'down', badge: 'book', tone: 'accent' },
  file: { eyes: 'down', badge: 'file', tone: 'primary' },
  info: { eyes: 'open', brows: 'curious', badge: 'info', tone: 'primary' },
  lock: { eyes: 'soft', badge: 'lock', tone: 'accent' },
  care: { eyes: 'soft', badge: 'heart', tone: 'danger' },
  send: { eyes: 'happy', badge: 'send', tone: 'success' },
  message: { eyes: 'open', badge: 'message', tone: 'primary' },
  graph: { eyes: 'up', badge: 'graph', tone: 'primary' },
  calendar: { eyes: 'open', badge: 'calendar', tone: 'primary' },
  mail: { eyes: 'happy', badge: 'bell', tone: 'accent' },
  account: { eyes: 'happy', badge: 'users', tone: 'primary' },
  live: { eyes: 'wow', badge: 'monitor', tone: 'primary' },
  alert: { eyes: 'open', brows: 'worried', badge: 'alert', tone: 'misconception' },
  time: { eyes: 'open', badge: 'clock', tone: 'accent' },
} satisfies Record<string, Variant>

export type NalaIconName = keyof typeof variants

const brand = { body: '#2447D1', face: '#FCEFD2', ink: '#15213B', beak: '#E7794A', iris: '#F2B23A' }
const tones: Record<Tone, { fill: string; glyph: string }> = {
  primary: { fill: 'var(--color-primary)', glyph: 'var(--color-surface)' },
  success: { fill: 'var(--color-success-text)', glyph: 'var(--color-surface)' },
  accent: { fill: brand.iris, glyph: brand.ink },
  danger: { fill: 'var(--color-danger-text)', glyph: 'var(--color-surface)' },
  muted: { fill: 'var(--color-text-secondary)', glyph: 'var(--color-surface)' },
  misconception: { fill: 'var(--color-misconception-text)', glyph: 'var(--color-surface)' },
}
const look: Record<'open' | 'up' | 'down' | 'wow', readonly [number, number]> = { open: [0, .3], up: [.4, -1], down: [0, 1.1], wow: [0, 0] }
const head = 'M5 12.5C5 8 6.4 5.2 8.4 5.2C10.1 5.2 12.2 7.2 14 7.7C15.3 8 16.7 8 18 7.7C19.8 7.2 21.9 5.2 23.6 5.2C25.6 5.2 27 8 27 12.5V18.5C27 24.8 22.5 28.8 16 28.8C9.5 28.8 5 24.8 5 18.5Z'
const line = { fill: 'none', stroke: brand.ink, strokeWidth: 1.75, strokeLinecap: 'round' as const }

function Eyes({ eyes, shift = 0 }: { eyes: Eyes; shift?: number }) {
  if (eyes === 'happy') return <>{[11.7, 20.3].map((cx) => <g key={cx}><circle cx={cx} cy="15.6" r="3.8" fill="#FFFFFF" /><path {...line} d={`M${cx - 2.3} 16.1Q${cx} 13.1 ${cx + 2.3} 16.1`} /></g>)}</>
  if (eyes === 'soft') return <>{[11.7, 20.3].map((cx) => <g key={cx}><circle cx={cx} cy="15.6" r="3.8" fill="#FFFFFF" /><path {...line} d={`M${cx - 2.2} 15.1Q${cx} 17.5 ${cx + 2.2} 15.1`} /></g>)}</>
  const [lx, dy] = look[eyes], dx = lx + shift, irisR = eyes === 'wow' ? 2.95 : 2.75, pupilR = eyes === 'wow' ? 1.9 : 1.75
  return <>{[11.7, 20.3].map((cx) => <g key={cx}>
    <circle cx={cx} cy="15.6" r="3.8" fill="#FFFFFF" />
    <circle cx={cx + dx * .5} cy={15.6 + dy * .5} r={irisR} fill={brand.iris} />
    <circle cx={cx + dx} cy={15.6 + dy} r={pupilR} fill={brand.ink} />
    <circle cx={cx + dx - .75} cy={15.6 + dy - .75} r=".72" fill="#FFFFFF" />
  </g>)}</>
}

function Cheeks() {
  return <g fill="#F4A98A"><ellipse cx="8.1" cy="20.2" rx="1.85" ry="1.05" /><ellipse cx="23.9" cy="20.2" rx="1.85" ry="1.05" /></g>
}

/** Decorative: the adjacent text always says what it means. Set `--nala-ring` on a tinted parent so the badge ring matches it. */
export function NalaIcon({ name, size = 28 }: { name: NalaIconName; size?: number }) {
  const v: Variant = variants[name]
  const tone = tones[v.tone]
  return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}>
    <path d={head} fill={brand.body} />
    <circle cx="11.7" cy="15.6" r="5.2" fill={brand.face} />
    <circle cx="20.3" cy="15.6" r="5.2" fill={brand.face} />
    <Eyes eyes={v.eyes} />
    <Cheeks />
    {v.brows === 'curious' && <g {...line} strokeWidth={1.45}><path d="M9.1 10.2Q11.7 9.5 14.1 10.2" /><path d="M17.9 9.7Q20.3 8.2 22.9 9.3" /></g>}
    {v.brows === 'worried' && <g {...line} strokeWidth={1.45}><path d="M9.1 10.1Q11.7 10.3 14.1 9.1" /><path d="M17.9 9.1Q20.3 10.3 22.9 10.1" /></g>}
    <path d="M14.5 18.8Q16 18.2 17.5 18.8Q16.9 21.1 16 21.8Q15.1 21.1 14.5 18.8Z" fill={brand.beak} />
    <circle cx="25" cy="25" r="7.6" style={{ fill: tone.fill, stroke: 'var(--nala-ring, var(--color-surface))', strokeWidth: 1.8 } as CSSProperties} />
    <svg x="19.4" y="19.4" width="11.2" height="11.2" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: tone.glyph }}>{iconPaths[v.badge]}</svg>
  </svg>
}

// Seeded by the student's name, so a child keeps the same Nala on every page. Every part is neutral or
// cheerful and none of it depends on progress, status or safety: an avatar must never rank or label a child.
const seedOf = (text: string) => { let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619); return h >>> 0 }
const avatarEyes: readonly Eyes[] = ['open', 'up', 'happy', 'soft']
const avatarTilt = [-6, 0, 6]
const avatarShift = [-0.7, 0, 0.7]

/** A student's own Nala. Decorative: the name always sits next to it. */
export function NalaAvatar({ seed, size = 36 }: { seed: string; size?: number }) {
  const h = seedOf(seed.trim().toLocaleLowerCase('id-ID'))
  const eyes = avatarEyes[h % 4], tilt = avatarTilt[(h >>> 3) % 3], shift = avatarShift[(h >>> 6) % 3]
  return <svg width={size} height={size} viewBox="2 3 28 28" aria-hidden="true" focusable="false" style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}>
    <g transform={`rotate(${tilt} 16 17)`}>
      <path d={head} fill={brand.body} />
      <circle cx="11.7" cy="15.6" r="5.2" fill={brand.face} />
      <circle cx="20.3" cy="15.6" r="5.2" fill={brand.face} />
      <Eyes eyes={eyes} shift={eyes === 'happy' || eyes === 'soft' ? 0 : shift} />
      <Cheeks />
      <path d="M14.5 18.8Q16 18.2 17.5 18.8Q16.9 21.1 16 21.8Q15.1 21.1 14.5 18.8Z" fill={brand.beak} />
    </g>
  </svg>
}
