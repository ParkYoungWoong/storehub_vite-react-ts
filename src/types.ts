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
  totalSales: number // 12개월 매출 합계 (서버에서 계산)
}

// 대시보드 집계 응답: 서버가 /dashboard 로 미리 계산해 내려주는 모양
export interface RegionSales {
  region: string
  total: number
}

export interface MonthlyTotal {
  month: string
  total: number
}

export interface PieDatum {
  name: string
  value: number
}

export interface Dashboard {
  totalStores: number
  activeStores: number
  totalSales: number
  avgSales: number
  regionSales: RegionSales[]
  monthlySales: MonthlyTotal[]
  pieData: PieDatum[]
}

// 라인차트(MonthlyLineChart) prop 모양. 대시보드/매장 상세가 각자 데이터를 이 모양으로 맞춰 전달한다.
export interface LinePoint {
  label: string // 'YYYY-MM'
  value: number
}
