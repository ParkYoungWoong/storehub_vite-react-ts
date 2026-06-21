import { create } from 'zustand'
import { combine, persist } from 'zustand/middleware'
import { delay } from '@/utils'

export type UserRole = 'admin' | 'manager'

// 역할 키 -> 화면 표시용 한글 라벨
export const ROLE_LABEL: Record<UserRole, string> = {
  admin: '본사 관리자',
  manager: '매장 매니저'
}

export interface User {
  id: string
  username: string // 사용자 이름
  role: UserRole // 역할
}

interface AuthState {
  user: User | null
  accessToken: string | null
}

interface AuthActions {
  // 비동기 로그인: 가짜 지연 후 계정 검사 -> 성공 시 가짜 토큰 발급. 성공 여부 반환
  login: (id: string, password: string) => Promise<boolean>
  logout: () => void
}

const initialState: AuthState = {
  user: null,
  accessToken: null
}

// 데모용 하드코딩 계정 (실제 서버/검증 없음)
interface FakeAccount extends User {
  password: string
}

const FAKE_ACCOUNTS: FakeAccount[] = [
  { id: 'admin', username: '박사장', password: 'admin1234', role: 'admin' },
  { id: 'heropy', username: '박영웅', password: 'qwer1234', role: 'manager' }
]

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    combine(
      {
        ...initialState
      },
      set => ({
        login: async (id, password) => {
          await delay(600)
          const account = FAKE_ACCOUNTS.find(account => {
            return account.id === id && account.password === password
          })
          if (!account) {
            return false
          }
          set({
            user: {
              id: account.id,
              username: account.username,
              role: account.role
            },
            accessToken: `fake-token-${account.id}-storehub`
          })
          return true
        },
        logout: () => set(initialState)
      })
    ),
    {
      name: 'storehub-auth'
      // storage: createJSONStorage(() => localStorage) // 기본값
    }
  )
)
