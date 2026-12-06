const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
const press = 'transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none'
const styles = {
  page: 'mx-auto grid max-w-340 gap-5',
  buttonCentered: 'min-h-9 gap-2 rounded-[8px] border-0 bg-surface px-3.5 text-[14px] font-bold text-ink hover:not-disabled:bg-info-bg [&>svg]:text-primary max-md:min-h-11',

  toolbar: 'flex flex-wrap items-center gap-2',
  segment: 'flex h-10 w-fit max-w-full shrink-0 items-stretch gap-0.5 rounded-[10px] border border-control-border bg-surface p-[3px]',
  segmentButton: `m-0 flex min-h-0 cursor-pointer items-center rounded-[7px] border-0 bg-transparent px-3 py-0 text-[13px] leading-none font-semibold whitespace-nowrap text-text-secondary ${press} ${focus} hover:not-disabled:bg-transparent hover:not-aria-pressed:text-ink aria-pressed:bg-info-bg aria-pressed:text-primary hover:aria-pressed:bg-info-bg`,
  selects: 'flex items-center gap-2 [&>div]:w-40 [&_button]:h-10 [&_button]:min-h-0 [&_button]:py-0 max-md:basis-full max-md:[&>div]:flex-1',
  count: 'sr-only',
  search: 'flex h-10 min-w-0 flex-[1_1_220px] items-center gap-2 rounded-[10px] border border-control-border bg-surface px-3 text-text-muted transition-[border-color,box-shadow] duration-150 focus-within:border-primary focus-within:shadow-[0_0_0_3px_rgb(36_71_209/14%)] max-md:basis-full [&_input]:min-h-0 [&_input]:w-full [&_input]:min-w-0 [&_input]:border-0 [&_input]:bg-transparent [&_input]:p-0 [&_input]:text-[13px] [&_input]:text-ink [&_input]:caret-primary [&_input]:outline-none [&_input::placeholder]:text-text-muted [&_input::placeholder]:opacity-100',
  reset: `m-0 h-10 min-h-0 py-0 cursor-pointer rounded-button border-0 bg-transparent px-3 text-[13px] font-semibold text-primary hover:bg-nav-hover ${focus} max-md:min-h-11`,

  panel: 'min-w-0 overflow-clip rounded-2xl bg-surface',
  panelState: 'px-4 py-5',
  skeleton: 'grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] [&>div]:h-56 [&>div]:rounded-2xl [&>div]:bg-surface [&>div:last-child]:h-36 lg:[&>div:last-child]:col-span-2',

  bento: 'grid gap-4',
  top: 'grid items-stretch gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:[&:has(>:only-child)]:grid-cols-1',
  card: 'flex min-w-0 flex-col gap-4 rounded-2xl bg-surface p-5',
  head: 'flex items-start gap-3 [&>div]:grid [&>div]:min-w-0 [&>div]:flex-1 [&>div]:gap-0.5 [&_h2]:m-0 [&_h2]:text-[16px] [&_h2]:leading-6 [&_h2]:font-bold [&_h2]:text-ink [&_p]:m-0 [&_p]:text-[13px] [&_p]:leading-5 [&_p]:text-text-muted',
  total: 'grid h-7 min-w-7 place-items-center rounded-pill bg-paper px-2 text-[13px] font-extrabold tabular-nums text-ink',
  rows: 'm-0 grid list-none gap-2 p-0',
  tiles: 'm-0 grid list-none grid-cols-4 gap-2 p-0 max-xl:grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1',
  item: `group relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl bg-paper px-3 py-3 text-ink ${press} data-[stage=ready]:bg-success-bg data-[stage=review]:bg-warning-bg data-[stage=empty]:grid-cols-1 data-[stage=empty]:content-between data-[stage=empty]:gap-y-3 data-[stage=empty]:p-4 hover:brightness-[.98] has-[h3_a:focus-visible]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-primary)_28%,transparent)]`,
  version: 'grid size-10 place-items-center rounded-[10px] bg-surface text-[13px] font-extrabold tabular-nums text-ink',
  body: 'grid min-w-0 gap-0.5 group-data-[stage=empty]:col-start-1',
  title: "m-0 line-clamp-2 text-[14px] leading-5 font-bold text-ink wrap-anywhere [&_a]:text-inherit [&_a]:no-underline [&_a]:outline-none [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:rounded-xl [&_a]:after:content-[''] [&_a:hover]:text-primary",
  detail: 'm-0 truncate text-[13px] leading-5 text-text-secondary',
  hint: 'inline-flex h-8 items-center rounded-[8px] bg-surface px-3 text-[13px] font-bold whitespace-nowrap text-primary group-data-[stage=empty]:h-auto group-data-[stage=empty]:justify-self-start group-data-[stage=empty]:bg-transparent group-data-[stage=empty]:p-0',
  publish: `relative z-[1] inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-tinta px-3 text-[13px] font-bold whitespace-nowrap text-white no-underline ${press} ${focus} hover:bg-primary-hover active:scale-[.97] max-md:h-10 max-sm:col-span-full max-sm:mt-3 max-sm:justify-center`,
  note: 'mt-auto mb-0 flex items-center gap-3 border-t border-paper pt-4 text-[13px] leading-[1.5] text-text-secondary [&_b]:font-bold [&_b]:text-ink [&>svg]:shrink-0',
  clear: 'm-0 flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-[13px] leading-5 font-semibold text-text-secondary [&>svg]:shrink-0',
} satisfies Record<string, string>

export default styles
