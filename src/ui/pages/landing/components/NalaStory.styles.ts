// Tailwind classes for NalaStory.tsx.
// `nalastory-*` names carry no styles: they are hooks for the nested selectors in other entries.
// The scroll writes --p (whole run), --rise (Nala climbs in), --focus (intro hands over to the story), --story and
// --v (scroll velocity, for a little lean) on the section; everything below reads them, so nothing re-renders per frame.

// The swapped word wears NALAR's Tinta.
const tintaInk = '[color:var(--tinta)]'

const styles = {
  hero: 'nalastory-hero relative h-[400svh] data-[static=true]:h-auto [--p:0] [--rise:0] [--focus:0] [--story:0] [--v:0] [--tinta:var(--color-primary)] [--nala-size:min(50svh,470px)] [--lift:calc(46svh_-_var(--nala-size)_/_2)] max-lg:[--nala-size:min(74vw,42svh,340px)] motion-reduce:[--rise:1]',
  pin: 'sticky top-0 h-svh min-h-[560px] overflow-hidden isolate',
  // Stage: Nala and the NALAR doorway share one anchor, bottom centre, so the scroll moves them together.
  figure: 'm-0 inset-0 absolute pointer-events-none',
  halo: 'bottom-0 left-[50%] w-[calc(var(--nala-size)_*_1.06)] aspect-[360/440] absolute [background:radial-gradient(closest-side_at_50%_62%,color-mix(in_srgb,var(--color-accent)_24%,transparent),transparent)] [opacity:var(--rise)] [transform-origin:50%_100%] [transform:translate3d(-50%,calc((1_-_var(--rise))_*_30%_-_var(--focus)_*_var(--lift)_+_4%),0)_scale(calc(0.74_+_var(--focus)_*_0.3))]',
  arch: 'w-full h-full block overflow-visible',
  // The doorway draws itself as the reader scrolls.
  archPath: '[fill:none] [stroke-linecap:round] [stroke-dasharray:100] [stroke:var(--tinta)] [stroke-width:7] [stroke-dashoffset:calc(100_-_var(--rise)_*_45_-_var(--focus)_*_55)] motion-reduce:[stroke-dashoffset:0]',
  archEcho: '[fill:none] [stroke-linecap:round] [stroke-dasharray:100] stroke-[rgb(36_71_209_/_16%)] [stroke-width:2.5] [stroke-dashoffset:calc(100_-_var(--focus)_*_100)] motion-reduce:[stroke-dashoffset:0]',
  sun: 'fill-accent [transform-box:fill-box] [transform-origin:center] [transform:scale(var(--focus))] motion-reduce:[transform:none]',
  nala: 'bottom-0 left-[50%] w-[var(--nala-size)] aspect-square absolute [transform-origin:50%_100%] [transform:translate3d(-50%,calc((1_-_var(--rise))_*_30%_-_var(--focus)_*_var(--lift)),0)_scale(calc(0.78_+_var(--focus)_*_0.22))_rotate(calc(var(--v)_*_-6deg))] [will-change:transform]',
  shadow: 'top-[85%] left-[50%] w-[46%] h-[7%] absolute -translate-x-1/2 rounded-[50%] [background:radial-gradient(closest-side,rgb(21_33_59_/_20%),transparent)] [animation:nalastory-shadow_4.2s_ease-in-out_infinite] motion-reduce:[animation:none]!',
  float: 'inset-0 block absolute [animation:nalastory-peek_1100ms_cubic-bezier(0.34,1.3,0.64,1)_200ms_both,nalastory-float_4.2s_ease-in-out_1.3s_infinite] motion-reduce:[animation:none]!',
  // One render per pose, stacked. The active one squashes in like a keyframe flip, no crossfade ghosting between angles.
  pose: 'inset-0 w-full h-full absolute select-none opacity-0 [transform-origin:50%_88%] data-[active=true]:opacity-100 data-[active=true]:[animation:nalastory-pose_520ms_cubic-bezier(0.34,1.5,0.64,1)] motion-reduce:[animation:none]!',
  // Story: caption on the left, Nala in the middle column, the evidence card on the right; stacked on phones.
  story: 'pt-[calc(var(--header-height)_+_8px)] pb-5 inset-0 grid absolute content-between pointer-events-none [opacity:var(--focus)] [transform:translate3d(0,calc((1_-_var(--focus))_*_32px),0)] lg:py-0 lg:gap-6 lg:grid-cols-[minmax(0,1fr)_var(--nala-size)_minmax(0,1fr)] lg:content-center',
  caption: 'gap-3 grid justify-items-center text-center lg:col-start-1 lg:justify-items-start lg:text-left',
  counter: 'tabular-nums text-[0.875rem] font-bold tracking-[0.04em] [color:var(--tinta)] [&_small]:ml-1 [&_small]:text-text-muted [&_small]:text-[0.875rem] [&_small]:font-semibold max-lg:hidden',
  display: 'm-0 grid text-[clamp(2.5rem,1.2rem_+_3vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] max-lg:gap-[0.24em] max-lg:flex max-lg:justify-center max-lg:text-[clamp(2.1rem,1.4rem_+_3.2vw,2.9rem)]',
  // The reference swaps the headline's last word in a mask; the scroll's lean skews it a touch.
  slot: 'pb-[0.14em] -mb-[0.14em] grid overflow-hidden text-left [transform:skewY(calc(var(--v)_*_-5deg))]',
  word: `[grid-area:1/1] block ${tintaInk} [transition:transform_700ms_var(--ease-out),opacity_420ms_ease] data-[state=next]:opacity-0 data-[state=next]:[transform:translateY(105%)] data-[state=past]:opacity-0 data-[state=past]:[transform:translateY(-105%)] motion-reduce:[transition:none]!`,
  line: 'max-w-[24rem] text-pretty text-text-secondary text-[1.0625rem] leading-[1.55] [animation:nalastory-in_620ms_var(--ease-out)_140ms_both] max-lg:max-w-[30rem] max-lg:text-[0.9375rem] motion-reduce:[animation:none]!',
  cards: 'grid items-end lg:col-start-3 lg:items-center [&>*]:[grid-area:1/1]',
  // Cards: the leaving one exits fast, the arriving one enters slower and later.
  card: 'w-full max-w-[360px] justify-self-center [transition:opacity_240ms_ease,transform_300ms_var(--ease-out),filter_240ms_ease] data-[state=next]:opacity-0 data-[state=next]:[transform:translateY(26px)_scale(0.96)] data-[state=next]:[filter:blur(6px)] data-[state=past]:opacity-0 data-[state=past]:[transform:translateY(-22px)_scale(0.96)] data-[state=past]:[filter:blur(6px)] data-[state=on]:[transition:opacity_480ms_ease_160ms,transform_620ms_var(--ease-out)_160ms,filter_480ms_ease_160ms] lg:justify-self-end max-lg:max-w-[420px] motion-reduce:[transition:none]!',
  ask: 'px-5 py-4.5 gap-3 bg-surface grid [border-radius:22px_22px_22px_6px] [box-shadow:0_1px_2px_rgb(21_33_59_/_6%),0_28px_56px_-22px_rgb(21_33_59_/_32%)]',
  bubble: 'text-pretty text-[1.0625rem] font-medium leading-[1.55] max-lg:text-[0.9375rem]',
  askHead: 'gap-3 flex items-center justify-between',
  who: 'gap-2 inline-flex items-center text-[0.875rem] font-bold',
  progress: 'gap-1 inline-flex items-center [&_i]:w-4 [&_i]:h-[5px] [&_i]:bg-surface-muted [&_i]:rounded-[3px] [&_i[data-on=true]]:[background:var(--tinta)] [&_b]:ml-1.5 [&_b]:whitespace-nowrap [&_b]:text-text-muted [&_b]:text-[0.75rem] [&_b]:font-semibold',
  answer: 'px-5 py-4.5 gap-1.5 bg-info-bg grid [border-radius:22px_6px_22px_22px] [box-shadow:0_22px_44px_-22px_rgb(10_20_60_/_55%)] [&_p]:font-reading [&_p]:text-[1rem] [&_p]:leading-[1.55] max-lg:[&_p]:text-[0.9375rem]',
  answerWho: '[color:var(--tinta)] text-[0.75rem] font-bold',
  evidence: 'px-5 py-4.5 gap-2.5 grid rounded-[22px] text-[#FFFFFF] [background:var(--projector)] [box-shadow:0_30px_56px_-18px_rgb(10_20_60_/_60%)] [&_p]:text-[#E4E8F2] [&_p]:font-reading [&_p]:text-[1rem] [&_p]:leading-[1.45] [&_mark]:text-inherit [&_mark]:[background:linear-gradient(rgb(242_178_58_/_38%),rgb(242_178_58_/_38%))_no-repeat_0_88%_/_100%_55%]',
  evidenceHead: 'flex items-baseline justify-between [&_span]:[color:var(--projector-muted)] [&_span]:text-[0.8125rem] [&_span]:font-semibold [&_b]:text-[1.5rem] [&_b]:font-extrabold [&_b]:tracking-[-0.02em] [&_small]:text-[#8792AB] [&_small]:text-[1rem]',
  evidenceFoot: 'text-[#8792AB] text-[0.75rem]',
  count: 'py-3.5 pr-4 pl-3.5 gap-3 bg-surface flex items-center rounded-[18px] [box-shadow:0_22px_44px_-22px_rgb(10_20_60_/_55%)] text-[0.875rem] leading-[1.4] text-text-secondary [&_strong]:block [&_strong]:text-ink [&_strong]:text-[0.9375rem]',
  countNumber: 'w-12 h-12 flex-none bg-misconception-bg grid items-center justify-items-center tabular-nums rounded-[14px] text-misconception-text text-[1.25rem] font-extrabold',
  // Progress rail: which beat of the story the reader is on.
  rail: 'm-0 p-1 bottom-[clamp(16px,4svh,40px)] left-[50%] gap-1 border border-[rgb(36_71_209_/_10%)] hidden absolute list-none -translate-x-1/2 rounded-[999px] [background:color-mix(in_srgb,var(--color-surface)_82%,transparent)] [backdrop-filter:blur(10px)] lg:flex [&_li]:px-3.5 [&_li]:py-1.5 [&_li]:gap-1.5 [&_li]:flex [&_li]:items-center [&_li]:rounded-[999px] [&_li]:text-text-muted [&_li]:text-[0.8125rem] [&_li]:font-semibold [&_li]:[transition:background-color_300ms_ease,color_300ms_ease] [&_b]:tabular-nums [&_b]:text-[0.6875rem] [&_b]:opacity-70 [&_li[data-state=past]]:text-ink [&_li[data-state=on]]:bg-primary [&_li[data-state=on]]:text-[#FFFFFF]',
} satisfies Record<string, string>

export default styles
