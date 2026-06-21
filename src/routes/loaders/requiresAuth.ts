import { redirect } from 'react-router'
import { useAuthStore } from '@/stores/auth'

export function requiresAuth({ request }: { request: Request }) {
  const token = useAuthStore.getState().accessToken
  if (!token) {
    const url = new URL(request.url)
    const redirectTo = url.pathname + url.search
    return redirect(`/login?redirectTo=${encodeURIComponent(redirectTo)}`)
  }
  return null
}
