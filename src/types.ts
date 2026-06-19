// 매장 도메인 공유 타입

export interface MonthlySale {
  month: string // 'YYYY-MM'
  amount: number // 매출 (단위: 만원)
}

export type StoreStatus = '운영중' | '휴점'

export interface Store {
  id: number
  name: string
  region: string // 시/도
  address: string
  lat: number
  lng: number
  manager: string
  phone: string
  status: StoreStatus
  openedAt: string // 'YYYY-MM-DD'
  monthlySales: MonthlySale[]
}
