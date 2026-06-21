import type { LoaderFunctionArgs } from 'react-router'
import client from '@/api/client'
import type { Store } from '@/types'

// 대시보드/목록/지도 공용: 전체 매장 로드
export async function storesLoader() {
  const { data } = await client.get<Store[]>('/stores')
  return { stores: data }
}

// 상세: URL 파라미터 :id 로 단건 로드
export async function storeDetailLoader({ params }: LoaderFunctionArgs) {
  const { data } = await client.get<Store>(`/stores/${params.id!}`)
  return { store: data }
}
