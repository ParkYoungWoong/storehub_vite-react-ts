import { apiGet } from './client'
import type { Store } from '@/types'

// 전체 매장 목록
export function getStores() {
  return apiGet<Store[]>('/stores')
}

// 매장 단건 (없는 id면 json-server가 404 -> apiGet에서 에러)
export function getStoreById(id: string | number) {
  return apiGet<Store>(`/stores/${id}`)
}
