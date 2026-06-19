// 매출 데이터 단위는 '만원'

// 매장 단위 금액 (예: 3,200만원)
export function formatManwon(manwon: number): string {
  return `${manwon.toLocaleString('ko-KR')}만원`
}

// 큰 합계는 억원으로 (예: 12.4억원)
export function formatEok(manwon: number): string {
  const eok = manwon / 10000
  return `${eok.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}억원`
}

// 차트 축처럼 짧게 (1만 이상은 억 단위로 축약)
export function compactWon(manwon: number): string {
  if (manwon >= 10000) return `${Math.round(manwon / 10000)}억`
  return manwon.toLocaleString('ko-KR')
}
