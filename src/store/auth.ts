import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface User {
  username: string
  name: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
}

interface AuthActions {
  // 비동기 로그인: 가짜 지연 후 계정 검사 -> 성공 시 가짜 토큰 발급. 성공 여부 반환
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
}

const initialState: AuthState = {
  user: null,
  accessToken: null
}

// 데모용 하드코딩 계정 (실제 서버/검증 없음)
const FAKE_ACCOUNT = { username: 'admin', password: '1234' }

// persist 사용 시 액션을 actions 객체로 묶지 않고 최상위에 둔다(직렬화 대상에서 제외)
export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    set => ({
      ...initialState,
      login: async (username, password) => {
        // 네트워크 지연 흉내 (비동기 액션 예시)
        await new Promise(resolve => setTimeout(resolve, 600))
        if (
          username !== FAKE_ACCOUNT.username ||
          password !== FAKE_ACCOUNT.password
        ) {
          return false
        }
        set({
          user: { username, name: '본사 관리자' },
          accessToken: `fake-token-${username}-storehub`
        })
        return true
      },
      logout: () => set(initialState)
    }),
    {
      name: 'storehub-auth',
      storage: createJSONStorage(() => localStorage),
      // 상태 값만 저장 (액션 함수는 코드에서 다시 정의되므로 제외)
      partialize: state => ({
        user: state.user,
        accessToken: state.accessToken
      })
    }
  )
)
