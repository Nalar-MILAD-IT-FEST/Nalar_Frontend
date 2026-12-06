const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
const press = 'transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none'
const columns = 'md:grid-cols-[minmax(0,1fr)_8.5rem_4rem_9rem_10.5rem]'
const styles = {
  page: 'mx-auto grid max-w-340 gap-5',
  buttonCentered: 'min-h-9 gap-2 rounded-[8px] border-0 bg-surface px-3.5 text-[14px] font-bold text-ink hover:not-disabled:bg-info-bg [&>svg]:text-primary max-md:min-h-11',

  toolbar: 'flex flex-wrap items-center gap-2',
  segment: 'flex h-10 w-fit max-w-full shrink-0 items-stretch gap-0.5 rounded-[10px] border border-control-border bg-surface p-[3px]',
  segmentButton: `m-0 flex min-h-0 cursor-pointer items-center rounded-[7px] border-0 bg-transparent px-3 py-0 text-[13px] leading-none font-semibold whitespace-nowrap text-text-secondary ${press} ${focus} hover:not-disabled:bg-transparent hover:not-aria-pressed:text-ink aria-pressed:bg-ink aria-pressed:text-white hover:aria-pressed:bg-ink`,
  selects: 'flex items-center gap-2 [&>div]:w-40 [&_button]:h-10 [&_button]:min-h-0 [&_button]:py-0 max-md:basis-full max-md:[&>div]:flex-1',
  count: 'sr-only',
  search: 'flex h-10 min-w-0 flex-[1_1_220px] items-center gap-2 rounded-[10px] border border-control-border bg-surface px-3 text-text-muted transition-[border-color,box-shadow] duration-150 focus-within:border-primary focus-within:shadow-[0_0_0_3px_rgb(36_71_209/14%)] max-md:basis-full [&_input]:min-h-0 [&_input]:w-full [&_input]:min-w-0 [&_input]:border-0 [&_input]:bg-transparent [&_input]:p-0 [&_input]:text-[13px] [&_input]:text-ink [&_input]:caret-primary [&_input]:outline-none [&_input::placeholder]:text-text-muted [&_input::placeholder]:opacity-100',
  reset: `m-0 h-10 min-h-0 py-0 cursor-pointer rounded-button border-0 bg-transparent px-3 text-[13px] font-semibold text-primary hover:bg-nav-hover ${focus} max-md:min-h-11`,

  panel: 'min-w-0 overflow-clip rounded-2xl bg-surface',
  panelState: 'px-4 py-5',
  skeleton: 'grid divide-y divide-paper overflow-clip rounded-2xl bg-surface [&>div]:h-[68px]',

  nala: 'm-0 flex items-center gap-3 border-b border-paper px-5 py-3 text-[13px] leading-5 text-text-secondary [&_b]:font-bold [&_b]:text-ink',
  table: 'min-w-0 overflow-clip rounded-2xl bg-surface',
  head: `grid items-center gap-4 border-b border-paper px-5 py-2.5 text-[12px] leading-4 font-semibold text-text-muted max-md:hidden ${columns}`,
  list: 'm-0 grid list-none divide-y divide-paper p-0',
  row: `group relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-5 py-3.5 ${press} hover:bg-nav-hover has-[h3_a:focus-visible]:bg-nav-hover ${columns}`,
  main: 'grid min-w-0 gap-0.5 max-md:col-span-2',
  title: "m-0 truncate text-[15px] leading-[22px] font-bold text-ink [&_a]:text-inherit [&_a]:no-underline [&_a]:outline-none [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:content-[''] [&_a:hover]:text-primary",
  state: 'm-0 truncate text-[13px] leading-5 text-text-muted',
  status: "inline-flex items-center gap-2 text-[13px] leading-5 font-medium whitespace-nowrap text-text-secondary before:size-1.5 before:shrink-0 before:rounded-full before:bg-text-muted before:content-[''] data-[status=draft]:before:bg-warning-text data-[status=locked]:before:bg-primary data-[status=reviewed]:before:bg-success-strong data-[status=archived]:before:bg-control-border",
  version: 'text-[13px] leading-5 text-text-secondary tabular-nums max-md:hidden',
  owner: 'min-w-0 truncate text-[13px] leading-5 text-text-secondary max-md:hidden',
  action: 'flex justify-end max-md:row-start-2 max-md:col-start-2',
  hint: 'text-[13px] leading-5 font-medium text-text-muted group-hover:text-primary',
  publish: `relative z-[1] inline-flex min-h-8 items-center gap-1.5 rounded-[8px] border border-control-border bg-surface px-2.5 text-[13px] font-semibold whitespace-nowrap text-ink no-underline ${press} ${focus} hover:border-primary hover:text-primary active:scale-[.97] max-md:min-h-10 [&>svg]:text-primary`,
} satisfies Record<string, string>

export default styles
