import { useState } from 'react'
import { cn } from '@/ui/cn'
import idleVideo from '@/ui/assets/nala/nala-idle.webm'
import idleVideoHevc from '@/ui/assets/nala/nala-idle.mov'
import idlePoster from '@/ui/assets/nala/nala-idle.webp'

export type MascotPose = 'waving' | 'thinking' | 'asking' | 'proud' | 'calm' | 'teacher'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export interface NalaMascotProps {
  pose?: MascotPose
  size?: number
  floating?: boolean
  interactive?: boolean
  speechBubble?: string | null
  onMascotClick?: () => void
  className?: string
  alt?: string
}

export function NalaMascot({
  pose = 'waving',
  size = 220,
  floating = true,
  interactive = false,
  speechBubble,
  onMascotClick,
  className = '',
  alt = 'Nala, maskot asisten penalaran NALAR',
}: NalaMascotProps) {
  const [internalBubble, setInternalBubble] = useState<string | null>(null)
  const [reduced] = useState(prefersReducedMotion)

  const activeBubble = speechBubble !== undefined ? speechBubble : internalBubble

  const handleClick = () => {
    if (interactive && speechBubble === undefined) {
      const quotes: Record<MascotPose, string[]> = {
        waving: [
          'Halo! Aku Nala 👋 Siap berdialog?',
          'Semangat belajar! Ayo kita uji logikamu.',
          'Hai! Siap menalar bersama hari ini?',
        ],
        thinking: [
          'Hmm… apa alasan di balik jawaban itu?',
          'Mari kita telaah langkah argumenmu…',
          'Bagaimana jika situasinya kita balik?',
        ],
        asking: [
          'Apa yang membuatmu yakin dengan hal itu?',
          'Gaya apa saja yang bekerja di sini?',
          'Bisa jelaskan polanya dengan kata-katamu?',
        ],
        proud: [
          'Hebat! Logikamu sangat runtut! 🌟',
          'Penalaran mandiri yang luar biasa! ✨',
          'Keren, kamu menemukan polanya sendiri!',
        ],
        calm: [
          'Tenang, tidak ada jawaban salah di sini.',
          'Tarik napas, susun alur pikiranmu.',
          'Fokus pada alasan di balik idemu.',
        ],
        teacher: [
          'Kendali penuh ada pada Ibu/Bapak Guru.',
          'Nala mencatat bukti kutipan verbatim.',
          'Peta kelas siap memberi wawasan nyata.',
        ],
      }
      const list = quotes[pose] || quotes.waving
      const next = list[Math.floor(Math.random() * list.length)]
      setInternalBubble(next)
    }
    if (onMascotClick) {
      onMascotClick()
    }
  }

  const containerClasses = cn(
    'relative inline-flex flex-col items-center justify-center select-none',
    floating && 'animate-mascot-float motion-reduce:animate-none',
    interactive && 'group/mascot cursor-pointer',
    className,
  )

  return (
    <div
      className={containerClasses}
      onClick={handleClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={interactive ? (e) => (e.key === 'Enter' || e.key === ' ') && handleClick() : undefined}
      aria-label={alt}
      title={interactive ? 'Klik untuk sapaan Nala!' : alt}
    >
      {activeBubble && (
        <div key={activeBubble} className="absolute bottom-[calc(100%-2px)] left-1/2 z-10 w-max max-w-[250px] -translate-x-1/2 animate-mascot-bubble rounded-[14px] border border-border bg-white px-4 py-[9px] text-center font-ui text-sm leading-[1.38] font-semibold whitespace-normal text-ink shadow-[0_8px_24px_rgb(21_33_59/9%)] before:absolute before:top-[calc(100%+1px)] before:left-1/2 before:-z-1 before:-translate-x-1/2 before:border-x-[7px] before:border-t-[7px] before:border-b-0 before:border-solid before:border-x-transparent before:border-t-border before:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-[6px] after:border-t-[6px] after:border-b-0 after:border-solid after:border-x-transparent after:border-t-white after:content-[''] motion-reduce:animate-none" role="status" aria-live="polite">
          {activeBubble}
        </div>
      )}

      <video
        poster={idlePoster}
        width={size}
        height={size}
        autoPlay={!reduced}
        loop
        muted
        playsInline
        aria-hidden="true"
        draggable={false}
        style={{ width: size }}
        className="block aspect-square h-auto max-w-full bg-transparent object-contain select-none transition-transform duration-250 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover/mascot:-translate-y-1 group-hover/mascot:scale-[1.02] group-active/mascot:translate-y-0.5 group-active/mascot:scale-[.98]"
      >
        <source src={idleVideoHevc} type='video/quicktime; codecs="hvc1"' />
        <source src={idleVideo} type="video/webm" />
      </video>
    </div>
  )
}
