import { useNavigate } from 'react-router'
import { useAuthStore } from '@/store/auth'

export default function TheHeader() {
  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6">
      <p className="text-sm text-slate-500">전국 매장 관리 대시보드</p>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-700">{user?.name}</span>
        <button
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
          로그아웃
        </button>
      </div>
    </header>
  )
}
