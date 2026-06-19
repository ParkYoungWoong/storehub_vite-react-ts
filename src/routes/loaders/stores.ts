import type { LoaderFunctionArgs } from 'react-router'
import { getStores, getStoreById } from '@/api/store'

// 대시보드/목록/지도 공용: 전체 매장 로드
export async function storesLoader() {
  const stores = await getStores()
  return { stores }
}

// 상세: URL 파라미터 :id 로 단건 로드
export async function storeDetailLoader({ params }: LoaderFunctionArgs) {
  const store = await getStoreById(params.id!)
  return { store }
}
