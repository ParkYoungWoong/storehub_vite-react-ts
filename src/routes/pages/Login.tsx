import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useAuthStore } from '@/store/auth'

export default function Login() {
  const login = useAuthStore(state => state.login)
  const navigate = useNavigate()
  // 가드가 넘겨준 redirectTo(원래 가려던 경로). 없으면 대시보드로.
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get('redirectTo') ?? '/'

  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('1234')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(username, password)
    setLoading(false)
    if (ok) {
      navigate(redirectTo, { replace: true })
    } else {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div className="flex h-full items-center justify-center bg-slate-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-5 rounded-xl bg-white p-8 shadow-sm">
        <div className="space-y-1 text-center">
          <p className="text-3xl">🏪</p>
          <h1 className="text-xl font-bold text-slate-800">StoreHub 로그인</h1>
          <p className="text-xs text-slate-400">본사 관리자 전용 대시보드</p>
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-medium text-slate-600">아이디</span>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-sm font-medium text-slate-600">비밀번호</span>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        </label>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-slate-900 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60">
          {loading ? '로그인 중...' : '로그인'}
        </button>

        <p className="text-center text-xs text-slate-400">
          데모 계정: admin / 1234
        </p>
      </form>
    </div>
  )
}
