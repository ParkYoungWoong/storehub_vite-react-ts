import type { Store } from '@/types'

// 매장 한 곳의 12개월 매출 총합.
// monthlySales(MonthlySale[]) 를 reduce 로 돌며 각 달의 amount 를 누적한다.
// reduce 의 두 번째 인자 0 은 누적값(acc)의 시작값이라, 빈 배열이면 0 을 반환한다.
export function storeTotalSales(store: Store): number {
  return store.monthlySales.reduce((acc, s) => acc + s.amount, 0)
}

export interface RegionSales {
  region: string
  total: number
}

// 지역별 매출 합계 (막대/파이 차트용), 매출 내림차순.
//
// 핵심은 Map 을 이용한 "그룹별 누적(group-by)" 패턴이다.
//   key   = 지역명(store.region)
//   value = 그 지역에 속한 매장들의 매출 총합
// map.get(region) || 0 :
//   해당 지역이 처음 등장하면 get 결과가 undefined 이므로, || 0 으로 0 을
//   시작값 삼아 더한다. (처음 보는 키를 안전하게 0 부터 누적하는 관용 표현)
export function aggregateByRegion(stores: Store[]): RegionSales[] {
  const map = new Map<string, number>()
  for (const store of stores) {
    map.set(store.region, (map.get(store.region) || 0) + storeTotalSales(store))
  }
  // [...map.entries()] : Map 을 [key, value] 튜플 배열로 펼친다.
  // 이어서 차트가 쓰기 좋은 { region, total } 객체로 바꾸고, total 내림차순 정렬.
  return [...map.entries()]
    .map(([region, total]) => ({ region, total }))
    .sort((a, b) => b.total - a.total)
}

export interface MonthlyTotal {
  month: string
  total: number
}

// 월별 전체 매출 추이 (라인 차트용), 월 오름차순.
//
// aggregateByRegion 과 같은 Map 누적 패턴이지만 여기서는 이중 루프다.
// 바깥 루프는 매장, 안쪽 루프는 그 매장의 월별 매출을 돌기 때문에
// "모든 매장 x 모든 달" 을 순회하면서 같은 month 끼리 amount 를 합친다.
export function aggregateByMonth(stores: Store[]): MonthlyTotal[] {
  const map = new Map<string, number>()
  for (const store of stores) {
    for (const s of store.monthlySales) {
      map.set(s.month, (map.get(s.month) || 0) + s.amount)
    }
  }
  // month 는 'YYYY-MM' 형식 문자열이라 사전순(localeCompare) 정렬이 곧 시간순이 된다.
  // (예: '2025-01' < '2025-02' < '2025-10') 그래서 별도 날짜 파싱이 필요 없다.
  return [...map.entries()]
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => a.month.localeCompare(b.month))
}
