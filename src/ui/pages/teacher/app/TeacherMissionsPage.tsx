import { useCallback, useState, type ReactNode } from 'react'
import { TeacherPageHead } from '@/ui/components/teacher-shell/TeacherPageHead'
import { Link, useSearchParams } from 'react-router'
import { publishable, type MissionSummary } from '@/domain/model/Teacher'
import type { TeacherService } from '@/domain/services/TeacherService'
import { ButtonLink } from '@/ui/components/button/ButtonLink'
import { Feedback } from '@/ui/components/feedback/Feedback'
import { Icon } from '@/ui/components/icon/Icon'
import { Loading } from '@/ui/components/loading/Loading'
import { Nala } from '@/ui/components/nala/Nala'
import { NalaEmpty } from '@/ui/components/nala/NalaState'
import { Select } from '@/ui/components/select/Select'
import { formatDay } from '@/ui/formatInstant'
import { LiveFeedback } from '@/ui/pages/live/LiveFrame'
import { noPollMs, useLiveResource } from '@/ui/pages/live/useLiveResource'
import styles from '@/ui/pages/teacher/TeacherMissions.styles'
import { missionRestoreRefusal, versionWord } from './missionText'
import { RestoreAction } from './RestoreAction'

type MissionFilter = 'all' | 'ready' | 'draft'
const matches = (mission: MissionSummary, filter: MissionFilter) => filter === 'all' || (filter === 'ready' ? publishable(mission) : !mission.latest_version || mission.latest_version.status === 'draft')
const owners: readonly { value: string; label: string }[] = [{ value: 'all', label: 'Semua' }, { value: 'mine', label: 'Buatan saya' }, { value: 'colleagues', label: 'Dari rekan' }]
const titleOrder = new Intl.Collator('id-ID', { numeric: true, sensitivity: 'base' })
const number = new Intl.NumberFormat('id-ID')

type Stage = 'ready' | 'review' | 'empty' | 'archived'
const stageOf = (mission: MissionSummary): Stage => mission.archived_at ? 'archived' : publishable(mission) ? 'ready' : mission.latest_version ? 'review' : 'empty'
const stageText: Record<Stage, { title: string; hint: string }> = {
  ready: { title: 'Siap diterbitkan', hint: 'Sudah ditinjau, bisa langsung dipakai di kelas.' },
  review: { title: 'Perlu ditinjau', hint: 'Periksa draf sebelum bisa diterbitkan.' },
  empty: { title: 'Belum disusun', hint: 'Misi sudah dibuat, drafnya belum ada.' },
  archived: { title: 'Diarsipkan', hint: 'Hanya dapat dibaca. Pulihkan untuk mengubah atau menerbitkan lagi.' },
}

function MissionItem({ mission, base, service, onRestored }: { mission: MissionSummary; base: string; service: TeacherService; onRestored: (mission: MissionSummary) => void }) {
  const version = mission.latest_version, stage = stageOf(mission), path = `${base}/missions/${mission.id}${mission.archived_at ? '?status=archived' : ''}`
  const owner = mission.can_edit ? 'Anda' : mission.created_by_name ?? 'Rekan guru'
  const detail = stage === 'archived' ? `Diarsipkan ${formatDay(mission.archived_at ?? '')}` : [mission.can_edit && stage === 'empty' ? null : owner, version?.status === 'locked' ? 'Pernah diterbitkan' : null, stage === 'review' && version && version.status !== 'draft' ? versionWord[version.status] ?? version.status : null].filter(Boolean).join(' · ')
  const action = stage === 'ready' ? <Link className={styles.publish} to={`${path}/publish`}><Icon name="send" size={14} />Terbitkan ke kelas</Link>
    : stage === 'archived' ? <RestoreAction action={(signal) => service.restoreMission(mission.id, signal)} onDone={() => onRestored(mission)} refusal={missionRestoreRefusal} className="relative z-[1] inline-grid justify-items-end gap-1" />
    : <span className={styles.hint}>{!mission.can_edit ? 'Lihat' : stage === 'review' ? 'Tinjau' : 'Susun draf'}</span>
  return <li className={styles.item} data-stage={stage} aria-label={mission.title}>
    {version && <span className={styles.version} aria-label={`Versi ${version.version_number}`}>v{version.version_number}</span>}
    <div className={styles.body}>
      <h3 className={styles.title}><Link to={path}>{mission.title}</Link></h3>
      {detail && <p className={styles.detail}>{detail}</p>}
    </div>
    {action}
  </li>
}

function StageCard({ stage, items, children, note }: { stage: Stage; items: number; children?: ReactNode; note?: ReactNode }) {
  return <section className={styles.card} data-stage={stage} aria-labelledby={`mission-stage-${stage}`}>
    <div className={styles.head}>
      <div><h2 id={`mission-stage-${stage}`}>{stageText[stage].title}</h2><p>{stageText[stage].hint}</p></div>
      <span className={styles.total}>{number.format(items)}</span>
    </div>
    {children}
    {note}
  </section>
}

export function TeacherMissionsPage({ service, base, schoolId }: { service: TeacherService; base: string; schoolId: string }) {
  const [params, setParams] = useSearchParams()
  const status = params.get('status') === 'archived' ? 'archived' : 'active'
  const read = useCallback(async (signal: AbortSignal) => ({ status, items: await service.missions(schoolId, signal, status) }), [service, schoolId, status])
  const { data: loaded, error, online, refresh } = useLiveResource(read, noPollMs)
  const data = loaded?.status === status ? loaded.items : null
  const [restored, setRestored] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<MissionFilter>('all')
  const [ownership, setOwnership] = useState('all')
  const [sort, setSort] = useState('original')
  const visible = (data ?? []).filter(mission => (status === 'archived' || matches(mission, filter))
    && (status === 'archived' || ownership === 'all' || mission.can_edit === (ownership === 'mine'))
    && mission.title.toLocaleLowerCase('id-ID').includes(query.trim().toLocaleLowerCase('id-ID')))
  if (sort !== 'original') visible.sort((a, b) => titleOrder.compare(a.title, b.title) * (sort === 'title-desc' ? -1 : 1))
  const filtered = Boolean(query.trim()) || (status === 'active' && (filter !== 'all' || ownership !== 'all'))
  function reset() { setQuery(''); setFilter('all'); setOwnership('all') }
  const statusSwitch = <div className={styles.segment} role="group" aria-label="Status pustaka">{(['active', 'archived'] as const).map((value) => <button key={value} type="button" className={styles.segmentButton} aria-pressed={status === value} onClick={() => { const next = new URLSearchParams(params); if (value === 'archived') next.set('status', value); else next.delete('status'); setParams(next) }}>{value === 'active' ? 'Aktif' : 'Diarsipkan'}</button>)}</div>
  const grouped = { ready: [] as MissionSummary[], review: [] as MissionSummary[], empty: [] as MissionSummary[], archived: [] as MissionSummary[] }
  for (const mission of visible) grouped[stageOf(mission)].push(mission)
  const waiting = grouped.review.filter((mission) => mission.can_edit).length
  const item = (mission: MissionSummary) => <MissionItem key={mission.id} mission={mission} base={base} service={service} onRestored={(entry) => { setRestored(entry.title); refresh() }} />
  const drafts = data?.filter((mission) => matches(mission, 'draft')).length ?? 0

  return <div className={styles.page}>
    <TeacherPageHead title="Misi" subtitle={status === 'archived' ? 'Baca kembali versi dan riwayat misi yang diarsipkan. Arsip tidak dapat diubah atau diterbitkan.' : data && data.length > 0 ? `${number.format(data.length)} misi${drafts > 0 ? `, ${number.format(drafts)} masih dalam persiapan` : ''}. Hanya versi yang sudah ditinjau yang bisa diterbitkan.` : 'Siapkan bahan belajar, tinjau draf, lalu terbitkan ke kelas.'} />
    {!(data && data.length > 0) && <div className={styles.toolbar}>{statusSwitch}</div>}
    <LiveFeedback error={error} online={online} refresh={refresh} />
    {restored && <div className="transition-[opacity,transform] duration-200 ease-out starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none"><Feedback tone="success" title={`Misi “${restored}” dipulihkan`} announce>Misi bisa diubah dan diterbitkan lagi. <Link to={`${base}/missions`}>Buka di daftar Aktif</Link>.</Feedback></div>}
    {!data && !error && <><div className={styles.panel}><div className={styles.panelState}><Loading label="Memuat misi…" /></div></div><div className={styles.skeleton} aria-hidden="true">{[0, 1, 2].map(key => <div key={key} />)}</div></>}
    {!data && error && <section className={styles.panel}><NalaEmpty mood="oops" title="Pustaka misi belum dapat ditampilkan">Gunakan pilihan pemulihan di atas untuk memuatnya lagi.</NalaEmpty></section>}
    {data && data.length === 0 && <section className={styles.panel}><NalaEmpty mood={status === 'archived' ? 'read' : 'ask'} title={status === 'archived' ? 'Belum ada misi diarsipkan' : 'Belum ada misi'} action={status === 'active' ? <ButtonLink className={styles.buttonCentered} to={`${base}/missions/new`}><Icon name="plus" size={16} />Buat misi pertama</ButtonLink> : undefined}>
      {status === 'archived' ? 'Misi yang diarsipkan, termasuk dari topik diarsipkan, tetap dapat dibaca di sini.' : 'Mulai dari basis pengetahuan dengan konsep yang sudah disetujui, lalu susun misi pertama Anda.'}
    </NalaEmpty></section>}
    {data && data.length > 0 && <section aria-labelledby="mission-library-title" className="grid gap-3">
      <h2 id="mission-library-title" className="sr-only">Pustaka misi</h2>
      <p className={styles.count} role="status">{filtered ? `Menampilkan ${number.format(visible.length)} dari ${number.format(data.length)} misi` : `${number.format(data.length)} misi di pustaka sekolah`}</p>
      <div className={styles.toolbar}>
        {statusSwitch}
        {status === 'active' && <div className={styles.segment} role="group" aria-label="Pembuat misi">{owners.map((entry) => <button key={entry.value} type="button" className={styles.segmentButton} aria-pressed={ownership === entry.value} onClick={() => setOwnership(entry.value)}>{entry.label}</button>)}</div>}
        <label className={styles.search}><Icon name="search" size={16} /><input type="search" aria-label="Cari judul misi" placeholder="Cari judul misi…" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <div className={styles.selects}>
          {status === 'active' && <Select compact label="Filter status misi" value={filter} onChange={(value) => setFilter(value as MissionFilter)} options={[{ value: 'all', label: 'Semua status' }, { value: 'ready', label: 'Siap diterbitkan' }, { value: 'draft', label: 'Dalam persiapan' }]} />}
          <Select compact label="Urutkan misi" value={sort} onChange={setSort} options={[{ value: 'original', label: 'Urutan awal' }, { value: 'title-asc', label: 'Judul A-Z' }, { value: 'title-desc', label: 'Judul Z-A' }]} />
        </div>
        {filtered && <button className={styles.reset} type="button" onClick={reset}>Hapus filter</button>}
      </div>
      {visible.length === 0 ? <div className={styles.panel}><NalaEmpty mood="search" title="Tidak ada misi yang cocok" action={<button className={styles.reset} type="button" onClick={reset}>Tampilkan semua misi</button>}>Coba judul lain atau hapus filter untuk melihat seluruh misi.</NalaEmpty></div>
        : status === 'archived' ? <StageCard stage="archived" items={grouped.archived.length}><ul className={styles.rows} aria-label="Misi diarsipkan">{grouped.archived.map(item)}</ul></StageCard>
        : <div className={styles.bento}>
          {(grouped.ready.length > 0 || grouped.review.length > 0 || !filtered) && <div className={styles.top}>
            {grouped.ready.length > 0 && <StageCard stage="ready" items={grouped.ready.length}><ul className={styles.rows} aria-label={stageText.ready.title}>{grouped.ready.map(item)}</ul></StageCard>}
            {(grouped.review.length > 0 || !filtered) && <StageCard stage="review" items={grouped.review.length}
              note={waiting > 0 ? <p className={styles.note}><Nala mood="read" size={36} head /><span><b>{number.format(waiting)} draf</b> menunggu tinjauan Anda. Setelah ditinjau, misi pindah ke Siap diterbitkan.</span></p> : undefined}>
              {grouped.review.length > 0 ? <ul className={styles.rows} aria-label={stageText.review.title}>{grouped.review.map(item)}</ul>
                : <p className={styles.clear}><Nala mood="proud" size={36} head /><span>Tidak ada draf yang menunggu tinjauan.</span></p>}
            </StageCard>}
          </div>}
          {grouped.empty.length > 0 && <StageCard stage="empty" items={grouped.empty.length}><ul className={styles.tiles} aria-label={stageText.empty.title}>{grouped.empty.map(item)}</ul></StageCard>}
        </div>}
    </section>}
  </div>
}
