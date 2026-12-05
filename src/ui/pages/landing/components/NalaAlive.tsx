import { Nala } from '@/ui/components/nala/Nala'

export type AliveMood = 'hello' | 'ask' | 'think' | 'wow' | 'proud' | 'calm'

export function NalaAlive({ mood = 'hello', size = 240, head = false, label, animate = false }: { mood?: AliveMood; size?: number; head?: boolean; label?: string; animate?: boolean }) {
  const owl = <Nala mood={mood} size={size} head={head} label={label} animate={animate} />
  if (!animate) return owl
  return <span className="inline-block animate-mascot-float motion-reduce:animate-none">
    <span key={mood} className="block animate-nala-swap motion-reduce:animate-none">
      <Nala mood={mood} size={size} head={head} label={label} />
    </span>
  </span>
}
