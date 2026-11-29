import { useState } from 'react'
import { ShieldCheck, Video, Users, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { demoAccounts } from '@/data/accounts'
import logo from '@/assets/logo.png'

const features = [
  { icon: Users, text: 'Personel ve devriye takibi' },
  { icon: Video, text: 'Kamera ve alarm sistemleri' },
  { icon: ShieldCheck, text: 'Olay, risk ve uyum yönetimi' },
]

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const account = demoAccounts.find(
      (a) => a.email === email.trim() && a.password === password,
    )
    if (account) {
      onLogin(account)
    } else {
      setError('E-posta veya şifre hatalı.')
    }
  }

  function fillDemo(account) {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Sol: marka paneli */}
      <div className="hidden flex-col bg-navy text-white lg:flex">
        {/* Logo bandı */}
        <div className="bg-[#e0e0e0] px-12 py-5">
          <img src={logo} alt="Küresel Güvenlik" className="h-12 w-auto" />
        </div>

        {/* Orta içerik */}
        <div className="flex flex-1 flex-col justify-center px-12">
          <div className="mb-4 h-1 w-12 rounded bg-gold" />
          <h2 className="text-4xl font-semibold leading-tight">
            Güvenliğiniz,
            <br />
            tek ekrandan yönetilir.
          </h2>
          <p className="mt-4 max-w-md text-slate-300">
            Tüm güvenlik hizmetlerinizi, cihazlarınızı ve raporlarınızı
            müşteri portalı üzerinden anlık olarak takip edin.
          </p>
          <ul className="mt-8 space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-slate-200">
                <span className="rounded-md bg-white/10 p-2">
                  <Icon className="size-4 text-gold" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="px-12 pb-8 text-xs text-slate-400">
          © 2026 Küresel Güvenlik · Demo sürümü
        </p>
      </div>

      {/* Sağ: form */}
      <div className="flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 w-fit rounded-lg bg-[#e0e0e0] px-3 py-2 lg:hidden flex items-center justify-center">
            <img src={logo} alt="Küresel Güvenlik" className="h-8 w-auto" />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">Müşteri Girişi</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Hesabınızla giriş yaparak hizmetlerinizi görüntüleyin.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                type="email"
                placeholder="ornek@sirketiniz.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Şifre</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" className="w-full">
              <Lock className="size-4" />
              Giriş Yap
            </Button>
          </form>

          {/* Demo hesapları */}
          <div className="mt-8 rounded-lg border border-dashed bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Örnek hesaplar (tıklayınca doldurur)
            </p>
            <div className="mt-3 space-y-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => fillDemo(account)}
                  className="w-full rounded-md border px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
                >
                  <span className="font-medium">{account.company}</span>
                  <span className="block text-xs text-muted-foreground">
                    {account.email} · şifre: {account.password}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}