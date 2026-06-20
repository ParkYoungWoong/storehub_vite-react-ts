import { useNavigate } from 'react-router'
import { ROLE_LABEL, useAuthStore } from '@/store/auth'

export default function TheHeader() {
  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="border-line bg-surface flex h-16 items-center justify-between border-b px-6">
      <div className="flex items-center gap-2.5">
        <span className="relative flex size-2">
          <span className="bg-green absolute inline-flex size-full animate-ping rounded-full opacity-60" />
          <span className="bg-green relative inline-flex size-2 rounded-full" />
        </span>
        <span className="ui-eyebrow text-muted text-xs">Store Operations</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right leading-tight">
          <p className="text-ink text-sm font-semibold">{user?.username}</p>
          <p className="text-muted text-[11px]">
            {user ? ROLE_LABEL[user.role] : ''}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="ui-btn ui-btn-ghost px-4 py-2 text-sm">
          로그아웃
        </button>
      </div>
    </header>
  )
}
