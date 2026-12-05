import { Nala } from '@/ui/components/nala/Nala'

export type AliveMood = 'hello' | 'ask' | 'think' | 'wow' | 'proud' | 'calm'

export function NalaAlive({ mood = 'hello', size = 240, head = false, label, animate = false }: { mood?: AliveMood; size?: number; head?: boolean; label?: string; animate?: boolean }) {
  return <Nala mood={mood} size={size} head={head} label={label} animate={animate} />
}
