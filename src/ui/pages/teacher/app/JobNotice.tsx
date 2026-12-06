import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { jobEnded } from '@/domain/model/KnowledgeBase'
import type { Job } from '@/domain/model/KnowledgeBase'
import type { KnowledgeBaseService } from '@/domain/services/KnowledgeBaseService'
import { Feedback } from '@/ui/components/feedback/Feedback'
import { useLiveResource } from '@/ui/pages/live/useLiveResource'
import { generateFailure, jobFailure } from './kbText'

const jobPollMs = (job: Job | null) => job && jobEnded(job) ? null : 3000
const slowMs = 120_000
// Per job kind: what is happening, the failure title, the success title and what to do next.
const words: Readonly<Record<string, readonly [string, string, string, string]>> = {
  kb_detect_sections: ['Membaca materi dan daftar babnya', 'Materi gagal dibaca', 'Materi selesai dibaca', 'Pilih bab yang ingin disusun menjadi konsep.'],
  kb_build_section: ['Menyusun konsep dan miskonsepsi dari bab ini, biasanya beberapa menit', 'Bab gagal disusun', 'Bab selesai disusun', 'Tinjau konsep dan miskonsepsi barunya.'],
  mission_revise: ['Menyusun draf revisi berdasarkan masukan Anda', 'Draf revisi gagal disusun', 'Draf revisi selesai disusun', 'Bandingkan dengan versi dasar, lalu tinjau sebelum diterbitkan.'],
  mission_generate: ['Menyusun soal pembuka, rubrik, dan bank pertanyaan, biasanya satu sampai dua menit', 'Draf misi gagal disusun', 'Draf misi selesai disusun', 'Periksa isinya, lalu tandai sudah ditinjau.'],
}

// Follows one background job (an upload being read, a chapter build, a mission draft) and tells the page when it ends.
export function JobNotice({ kb, jobId, onDone, failedAction, names }: { kb: KnowledgeBaseService; jobId: string; onDone: (job: Job) => void; failedAction?: (job: Job) => ReactNode; names?: Readonly<Record<string, string>> }) {
  const read = useCallback((signal: AbortSignal) => kb.job(jobId, signal), [kb, jobId])
  const { data } = useLiveResource(read, jobPollMs)
  const [slow, setSlow] = useState(false)
  useEffect(() => { const timer = setTimeout(() => setSlow(true), slowMs); return () => clearTimeout(timer) }, [])
  // Reading stops once the job has ended, so this runs once per job.
  useEffect(() => { if (data && jobEnded(data)) onDone(data) }, [data, onDone])
  if (!data) return null
  const [running, failed, done, next] = words[data.kind] ?? ['Sedang diproses', 'Proses gagal', 'Proses selesai', '']
  const generate = data.kind === 'mission_generate'
  const code = data.error_code ?? ''
  const mission = generate || data.kind === 'mission_revise'
  if (data.status === 'failed') return <Feedback tone="danger" title={failed} announce>
    <p>{(generate ? generateFailure[code] : undefined) ?? jobFailure[code] ?? (mission ? 'Pembuatan misi gagal. Silakan coba lagi.' : 'Coba lagi. Jika tetap gagal, hubungi admin sekolah.')}</p>
    {failedAction?.(data)}
  </Feedback>
  if (data.status !== 'succeeded') return <Feedback title={slow && mission ? 'Masih menyusun misi…' : running} announce>{slow && mission ? 'Penyusunan misi bisa memakan beberapa menit. Halaman ini memperbarui sendiri.' : 'Halaman ini memperbarui sendiri.'}</Feedback>
  const ungrounded = data.generation_result?.ungrounded_concept_ids ?? []
  if (ungrounded.length === 0) return <Feedback tone="success" title={done} announce>{next}</Feedback>
  const known = ungrounded.map((id) => names?.[id]).filter((name): name is string => Boolean(name))
  return <Feedback tone="warning" title={done} announce>
    <p>Belum ada materi sumber untuk {known.length === ungrounded.length ? `konsep ${known.join(', ')}` : `${ungrounded.length} konsep sasaran`}. Draf tetap dapat dipakai; periksa bagian konsep itu lebih teliti.</p>
  </Feedback>
}
