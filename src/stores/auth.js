import { create } from 'zustand'
import { combine, persist } from 'zustand/middleware'
import { delay } from '@/utils'

// 역할 키 -> 화면 표시용 한글 라벨
export const ROLE_LABEL = {
  admin: '본사 관리자',
  manager: '매장 매니저'
}

const initialState = {
  user: null,
  accessToken: null
}

// 데모용 하드코딩 계정 (실제 서버/검증 없음)
const FAKE_ACCOUNTS = [
  { id: 'admin', username: '박사장', password: 'admin1234', role: 'admin' },
  { id: 'heropy', username: '박영웅', password: 'qwer1234', role: 'manager' }
]

export const useAuthStore = create()(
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
