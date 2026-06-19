import type { Store } from '@/types'

// 매장 한 곳의 12개월 매출 총합
export function storeTotalSales(store: Store): number {
  return store.monthlySales.reduce((acc, s) => acc + s.amount, 0)
}

export interface RegionSales {
  region: string
  total: number
}

// 지역별 매출 합계 (막대/파이 차트용), 매출 내림차순
export function aggregateByRegion(stores: Store[]): RegionSales[] {
  const map = new Map<string, number>()
  for (const store of stores) {
    map.set(store.region, (map.get(store.region) ?? 0) + storeTotalSales(store))
  }
  return [...map.entries()]
    .map(([region, total]) => ({ region, total }))
    .sort((a, b) => b.total - a.total)
}

export interface MonthlyTotal {
  month: string
  total: number
}

// 월별 전체 매출 추이 (라인 차트용), 월 오름차순
export function aggregateByMonth(stores: Store[]): MonthlyTotal[] {
  const map = new Map<string, number>()
  for (const store of stores) {
    for (const s of store.monthlySales) {
      map.set(s.month, (map.get(s.month) ?? 0) + s.amount)
    }
  }
  return [...map.entries()]
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => a.month.localeCompare(b.month))
}
