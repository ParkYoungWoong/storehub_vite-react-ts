import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useAuthStore } from '@/stores/auth'
import Logo from '@/components/ui/Logo'

export default function Login() {
  const login = useAuthStore(state => state.login)
  const navigate = useNavigate()
  // 가드가 넘겨준 redirectTo(원래 가려던 경로). 없으면 대시보드로.
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get('redirectTo') || '/'

  const [id, setId] = useState('admin')
  const [password, setPassword] = useState('admin1234')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(id, password)
    setLoading(false)
    if (ok) {
      navigate(redirectTo, { replace: true })
    } else {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden p-4">
      {/* 브랜드 분위기: 우상단 그래디언트 워시 */}
      <div className="brand-gradient pointer-events-none absolute -top-32 -right-32 size-96 rounded-full opacity-10 blur-3xl" />
      <div className="bg-blue pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full opacity-[0.06] blur-3xl" />

      <form
        onSubmit={handleSubmit}
        className="ui-card ui-rise relative w-full max-w-sm overflow-hidden">
        <div className="brand-gradient px-8 py-7 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-white/95">
              <Logo className="text-brand size-7" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              StoreHub
            </span>
          </div>
          <p className="mt-3 text-sm font-medium text-white/90">
            전국 매장 운영 대시보드
          </p>
        </div>

        <div className="space-y-5 p-8">
          <div>
            <p className="text-ink text-base font-bold">운영 콘솔 로그인</p>
            <p className="text-muted mt-0.5 text-sm">
              본사 관리자 계정으로 접속하세요.
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="text-muted text-xs font-semibold">아이디</span>
            <input
              value={id}
              onChange={e => setId(e.target.value)}
              className="ui-input w-full px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-muted text-xs font-semibold">비밀번호</span>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="ui-input w-full px-3.5 py-2.5 text-sm"
            />
          </label>

          {error && (
            <p className="bg-brand/8 text-brand rounded-lg px-3 py-2 text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="ui-btn ui-btn-primary w-full py-2.5 text-sm">
            {loading ? '로그인 중...' : '로그인'}
          </button>

          <p className="font-display text-muted text-center text-xs tracking-wide">
            DEMO / admin / admin1234
          </p>
        </div>
      </form>
    </div>
  )
}
