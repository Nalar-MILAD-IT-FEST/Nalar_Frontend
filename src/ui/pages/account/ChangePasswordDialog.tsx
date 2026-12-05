import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { OperationError } from '@/domain/model/OperationError'
import type { AccountDependencies } from './AccountDependencies'
import { Button } from '@/ui/components/button/Button'
import { Dialog } from '@/ui/components/dialog/Dialog'
import { Feedback } from '@/ui/components/feedback/Feedback'
import { Field } from '@/ui/components/field/Field'

type FieldErrors = { current?: string; next?: string; repeat?: string }

// The backend ends every session of the account after a change, so a success goes back to the login page.
export function ChangePasswordDialog({ open, onClose, change }: { open: boolean; onClose: () => void; change: NonNullable<AccountDependencies['changePassword']> }) {
  const navigate = useNavigate()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [repeat, setRepeat] = useState('')
  const [fields, setFields] = useState<FieldErrors>({})
  const [problem, setProblem] = useState('')
  const [pending, setPending] = useState(false)
  const busy = useRef(false)
  function close() {
    if (pending) return
    setCurrent(''); setNext(''); setRepeat(''); setFields({}); setProblem('')
    onClose()
  }
  async function submit() {
    if (busy.current) return
    const errors: FieldErrors = {}
    if (!current) errors.current = 'Masukkan kata sandi saat ini.'
    if ([...next].length < 8 || next.length > 256) errors.next = 'Gunakan 8–256 karakter.'
    if (next !== repeat || !repeat) errors.repeat = 'Kedua kata sandi baru harus sama.'
    setFields(errors)
    setProblem('')
    if (Object.keys(errors).length) return
    busy.current = true; setPending(true)
    try {
      await change.execute(current, next)
      navigate('/login', { state: { signOut: true } })
    } catch (failure) {
      const error = failure instanceof OperationError ? failure : new OperationError('unavailable')
      if (error.code === 'invalid_credentials') setFields({ current: 'Kata sandi saat ini salah.' })
      else if (error.code === 'weak_password') setFields({ next: error.message })
      else setProblem(error.message)
      setPending(false)
    } finally { busy.current = false }
  }
  return <Dialog open={open} title="Ubah kata sandi" description="Setelah diubah, semua sesi berakhir. Masuk lagi dengan kata sandi baru." onClose={close} dismissible={!pending}>
    <form noValidate onSubmit={(event) => { event.preventDefault(); void submit() }}>
      <fieldset className="m-0 grid min-w-0 gap-4 border-none p-0" disabled={pending}>
        <legend className="sr-only">Ubah kata sandi</legend>
        <Field label="Kata sandi saat ini" type="password" autoComplete="current-password" maxLength={256} required value={current} error={fields.current} onChange={(event) => setCurrent(event.target.value)} />
        <Field label="Kata sandi baru" type="password" autoComplete="new-password" maxLength={256} required help="Minimal 8 karakter. Gunakan kata sandi yang sulit ditebak." value={next} error={fields.next} onChange={(event) => setNext(event.target.value)} />
        <Field label="Ulangi kata sandi baru" type="password" autoComplete="new-password" maxLength={256} required value={repeat} error={fields.repeat} onChange={(event) => setRepeat(event.target.value)} />
      </fieldset>
      {problem && <div className="mt-4"><Feedback tone="danger" title={problem} announce /></div>}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button tone="secondary" disabled={pending} onClick={close}>Batal</Button>
        <Button type="submit" pending={pending} pendingLabel="Menyimpan…">Simpan kata sandi</Button>
      </div>
    </form>
  </Dialog>
}
