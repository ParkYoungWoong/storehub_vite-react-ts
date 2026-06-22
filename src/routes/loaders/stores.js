import client from '@/api/client'

// 대시보드: 서버가 미리 집계한 값(/dashboard)을 그대로 로드
export async function dashboardLoader() {
  const { data } = await client.get('/dashboard')
  return { dashboard: data }
}

// 목록/지도 공용: 전체 매장 로드
export async function storesLoader() {
  const { data } = await client.get('/stores')
  return { stores: data }
}

// 상세: URL 파라미터 :id 로 단건 로드
export async function storeDetailLoader({ params }) {
  const { data } = await client.get(`/stores/${params.id}`)
  return { store: data }
}
