import hello from '@/ui/assets/nala/nala-hello.webp'
import cheer from '@/ui/assets/nala/nala-cheer.webp'
import fly from '@/ui/assets/nala/nala-fly.webp'
import point from '@/ui/assets/nala/nala-point.webp'
import curious from '@/ui/assets/nala/nala-curious.webp'
import shy from '@/ui/assets/nala/nala-shy.webp'
import turn from '@/ui/assets/nala/nala-turn.webp'
import surprised from '@/ui/assets/nala/nala-surprised.webp'
import bye from '@/ui/assets/nala/nala-bye.webp'

export type NalaMood = 'hello' | 'ask' | 'think' | 'wow' | 'proud' | 'calm' | 'read' | 'search' | 'oops'

const pose: Record<NalaMood, string> = {
  hello,
  ask: point,
  think: curious,
  wow: surprised,
  proud: cheer,
  calm: shy,
  read: turn,
  search: fly,
  oops: bye,
}

const spring: Record<NalaMood, string> = {
  hello: 'animate-nala-wave',
  ask: 'animate-nala-bob',
  think: 'animate-nala-bob',
  wow: 'animate-nala-jump',
  proud: 'animate-nala-jump',
  calm: '',
  read: 'animate-nala-bob',
  search: 'animate-nala-bob',
  oops: 'animate-nala-bob',
}

export function Nala({ mood = 'hello', size = 120, head = false, label, animate = false }: { mood?: NalaMood; size?: number; head?: boolean; label?: string; animate?: boolean; expressive?: boolean }) {
  const viewBox = head ? '56 40 400 300' : '0 0 512 512'
  const height = (head ? size * 300 / 400 : size).toFixed(1)
  const enter = animate ? 'origin-[50%_100%] animate-nala-enter motion-reduce:animate-none' : undefined
  const bounce = animate && spring[mood] ? `[transform-box:view-box] origin-[50%_100%] ${spring[mood]} motion-reduce:animate-none` : undefined
  return <svg className={enter} width={size} height={height} viewBox={viewBox} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ display: 'block', overflow: 'visible', flexShrink: 0 }}>
    <g className={bounce}>
      <image href={pose[mood]} x="0" y="0" width="512" height="512" preserveAspectRatio="xMidYMid meet" />
    </g>
  </svg>
}
