import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { ActivationProof } from '@/domain/model/AccountActivation'
import { BrandMark } from '@/ui/components/brand/BrandMark'
import { Button } from '@/ui/components/button/Button'
import { Feedback } from '@/ui/components/feedback/Feedback'
import { Field } from '@/ui/components/field/Field'
import { Icon } from '@/ui/components/icon/Icon'
import type { NalaMood } from '@/ui/components/nala/Nala'
import { NalaLoginMotion } from './NalaLoginMotion'
import type { AccountDependencies } from './AccountDependencies'
import { useActivateAccountViewModel } from './useActivateAccountViewModel'
import login from './LoginPage.styles'
import styles from './ActivateAccount.styles'

type FocusedField = 'password' | 'repeat' | null

// `reset` serves the emailed password-reset link with the same form; only the wording and the call differ.
export function ActivateAccount({ proof, dependencies, mode = 'activate' }: { proof: ActivationProof | null; dependencies: AccountDependencies | null; mode?: 'activate' | 'reset' }) {
  const send = mode === 'reset' ? dependencies?.reset : dependencies?.activate
  const view = useActivateAccountViewModel(proof, send)
  const errorSummary = useRef<HTMLDivElement>(null)
  useEffect(() => { if (view.error) errorSummary.current?.focus() }, [view.error])
  const pending = view.status === 'pending'
  const invalid = !proof || view.status === 'invalid'
  const transient = view.error && !['weak_password', 'invalid_activation', 'rate_limited'].includes(view.error.code)
  const [focusedField, setFocusedField] = useState<FocusedField>(null)
  const done = view.status === 'done'
  const mood: NalaMood = invalid || view.error ? 'calm' : done ? 'proud' : pending ? 'think' : focusedField === 'password' ? 'calm' : focusedField === 'repeat' ? 'ask' : 'hello'
  const message = invalid ? 'Tautannya tidak bisa dipakai. Minta yang baru, ya.' : view.error ? 'Pelan-pelan saja. Kita bisa coba lagi.' : done ? 'Kata sandimu tersimpan. Ayo masuk!' : pending ? 'Sebentar, ya. Sedang menyimpan kata sandimu.' : focusedField === 'password' ? 'Pilih kata sandi yang hanya kamu yang tahu.' : focusedField === 'repeat' ? 'Ketik sekali lagi supaya sama persis.' : 'Hai, aku Nala. Yuk siapkan kata sandimu!'

  return <main className={login.page}>
    <a className={login.skip} href="#account-form">Lewati ke akun</a>
    <div className={login.topBar}>
      <a href="/" className={login.brand} aria-label="NALAR, beranda"><BrandMark size={30} /><span>nalar<span className={login.brandDot}>.</span></span></a>
      <a href="/" className={login.back}><Icon name="chevronLeft" size={16} /><span>Kembali ke beranda</span></a>
    </div>

    <section className={login.account} aria-label="Akun NALAR">
      <div className={login.content} id="account-form" tabIndex={-1}>
        <div className={login.cardHeader}>
          <h1>{mode === 'reset' ? 'Buat kata sandi baru' : 'Buat kata sandi'}</h1>
          <p>{mode === 'reset' ? 'Kata sandi lama tidak berlaku lagi setelah ini.' : 'Siapkan kata sandi untuk akun NALAR yang diberikan sekolah.'}</p>
        </div>
        <div className={styles.body}>
          {invalid ? <Feedback tone="warning" title="Tautan tidak dapat digunakan">{mode === 'reset' ? <>Tautan mungkin kedaluwarsa atau sudah digunakan. <Link to="/reset-password">Minta tautan baru</Link>.</> : "Tautan mungkin kedaluwarsa atau sudah digunakan. Minta tautan baru kepada admin sekolah. Jika sudah membuat kata sandi, masuk dengan email dari sekolah."}</Feedback>
            : view.status === 'done' ? <Feedback tone="success" title="Kata sandi tersimpan" announce>Masuk menggunakan email dari sekolah dan kata sandi yang baru dibuat.</Feedback>
              : !send ? <Feedback tone="warning" title="Aktivasi belum tersedia">Coba buka kembali tautan dari email nanti atau hubungi admin sekolah.</Feedback>
                : <>
                  {view.error && <div ref={errorSummary} tabIndex={-1} className={styles.error}>
                    <Feedback tone="danger" title="Kata sandi belum dapat dikonfirmasi" announce>
                      {transient ? 'Permintaan belum dapat dikonfirmasi. Coba masuk dengan kata sandi yang baru dibuat. Jika belum berhasil, minta tautan baru kepada admin sekolah.' : view.error.message}
                    </Feedback>
                  </div>}
                  <form aria-label="Buat kata sandi" noValidate onSubmit={(event) => { event.preventDefault(); void view.submit() }}>
                    <fieldset className={login.fields} disabled={pending}>
                      <legend className={login.srOnly}>Kata sandi akun</legend>
                      <Field id="activate-password" className={login.input} label="Kata sandi baru" name="new-password" type="password" autoComplete="new-password" maxLength={256} required help="Minimal 8 karakter. Gunakan kata sandi yang sulit ditebak." value={view.password} error={view.fields.password} onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField(null)} onChange={(event) => view.setPassword(event.target.value)} />
                      <Field id="activate-repeat" className={login.input} label="Ulangi kata sandi" name="repeat-password" type="password" autoComplete="new-password" maxLength={256} required value={view.repeat} error={view.fields.repeat} onFocus={() => setFocusedField('repeat')} onBlur={() => setFocusedField(null)} onChange={(event) => view.setRepeat(event.target.value)} />
                      <Button type="submit" className={login.submit} pending={pending} pendingLabel="Sedang menyimpan…">Simpan kata sandi<Icon name="chevronRight" size={18} /></Button>
                    </fieldset>
                  </form>
                </>}
          <Link className={styles.login} to="/login">{done ? 'Masuk ke NALAR' : 'Kembali ke masuk'}</Link>
        </div>
      </div>
    </section>

    <aside className={login.illustration} aria-label="Tentang NALAR">
      <div className={login.story}><h2>{mode === 'reset' ? <>Mulai lagi<br />dengan tenang.</> : <>Satu langkah lagi<br />menuju ruangmu.</>}</h2><p>Jelajahi cara berpikir, satu pertanyaan pada satu waktu.</p></div>
      <div className={login.companion} data-mood={mood}>
        <div className={login.mascot}><NalaLoginMotion mood={mood} message={message} /></div>
      </div>
      <p className={login.caption}>Nala menemani dialog, supaya siswa bisa menemukan alasan mereka sendiri.</p>
    </aside>
  </main>
}
