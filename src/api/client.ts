// json-server(가짜 REST 서버) 기본 주소
export const BASE_URL = 'http://localhost:3001'

// 공통 GET 래퍼: 응답이 실패면 에러를 던진다(라우터 errorElement에서 처리)
export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`데이터를 불러오지 못했습니다 (HTTP ${res.status})`)
  }
  return res.json() as Promise<T>
}
