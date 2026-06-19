import { redirect } from 'react-router'
import { useAuthStore } from '@/store/auth'

// 보호 라우트 가드 로더: 토큰이 없으면 로그인 페이지로 보낸다.
// 페이지 렌더링 전에 실행되며, 원래 가려던 경로를 redirectTo로 넘긴다.
export function requiresAuth({ request }: { request: Request }) {
  const token = useAuthStore.getState().accessToken
  if (!token) {
    const url = new URL(request.url)
    const redirectTo = url.pathname + url.search
    return redirect(`/login?redirectTo=${encodeURIComponent(redirectTo)}`)
  }
  return null
}
