import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreMap from '@/components/map/StoreMap'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function MapView() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="flex h-full flex-col space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">매장 지도</h1>
        <p className="text-sm text-slate-500">
          전국 {stores.length}개 매장 · 마커를 클릭하면 상세로 이동합니다
        </p>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl border border-slate-200">
        <StoreMap stores={stores} />
      </div>
    </div>
  )
}
