import { Link } from 'react-router'
import { Button } from '@/ui/components/button/Button'
import { Feedback } from '@/ui/components/feedback/Feedback'
import { Field } from '@/ui/components/field/Field'
import { Icon } from '@/ui/components/icon/Icon'
import { AccountLayout } from './AccountLayout'
import { AccountPreviewControl, AccountPreviewNote } from './AccountPreviewControl'
import { checkPassword } from './passwordRules'
import { useAccountPasswordViewModel } from './useAccountPasswordViewModel'
import login from './Login.styles'
import styles from './AccountPreview.styles'

export function AccountPassword() {
  const view = useAccountPasswordViewModel()
  const pending = view.preview.status === 'pending'
  const rules = checkPassword(view.next)
  return <AccountLayout>
    <div className={login.cardHeader}>
      <h1 className={login.title}>Ubah kata sandi</h1>
      <p className={login.subtitle}>Sari Wulandari · Guru</p>
    </div>
    <AccountPreviewNote />
    {view.done ? <div className={styles.result}>
      <Feedback tone="success" title="Kata sandi belum benar-benar diubah (pratinjau)">Tidak ada kata sandi yang disimpan atau diganti.</Feedback>
      <Button tone="secondary" onClick={view.again}>Ulangi pratinjau</Button>
    </div> : <>
      {view.preview.status === 'failed' && <div className={login.error}><Feedback tone="danger" title="Kata sandi belum berubah (contoh)" announce>Kata sandi saat ini tidak cocok. Isianmu yang lain tetap ada.</Feedback></div>}
      <form aria-label="Ubah kata sandi" noValidate onSubmit={(event) => { event.preventDefault(); view.submit() }}>
        <fieldset className={login.fields} disabled={pending}>
          <legend className={login.srOnly}>Kata sandi</legend>
          <Field label="Kata sandi saat ini" name="current-password" type="password" autoComplete="current-password" maxLength={256} required value={view.current} error={view.fields.current} onChange={(event) => view.setCurrent(event.target.value)} />
          <Field label="Kata sandi baru" name="new-password" type="password" autoComplete="new-password" maxLength={256} required value={view.next} error={view.fields.next} onChange={(event) => view.setNext(event.target.value)} />
          <ul className={styles.rules} aria-label="Syarat kata sandi">
            <li data-ok={rules.length}><Icon name={rules.length ? 'check' : 'minus'} size={14} />8+ karakter<span className={login.srOnly}>{rules.length ? ', terpenuhi' : ', belum'}</span></li>
            <li data-ok={rules.digit}><Icon name={rules.digit ? 'check' : 'minus'} size={14} />Ada angka<span className={login.srOnly}>{rules.digit ? ', terpenuhi' : ', belum'}</span></li>
          </ul>
          <Field label="Ulangi kata sandi baru" name="repeat-password" type="password" autoComplete="new-password" maxLength={256} required value={view.repeat} error={view.fields.repeat} onChange={(event) => view.setRepeat(event.target.value)} />
          <div className={styles.actions}>
            <Button type="submit" pending={pending} pendingLabel="Sedang menyimpan…">Simpan</Button>
            <Link className={styles.cancel} to="/login">Batal</Link>
          </div>
        </fieldset>
      </form>
      <AccountPreviewControl outcome={view.preview.outcome} setOutcome={view.preview.setOutcome} disabled={pending} />
    </>}
  </AccountLayout>
}
