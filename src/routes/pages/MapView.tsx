import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreMap from '@/components/map/StoreMap'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function MapView() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="flex h-full flex-col space-y-5">
      <header className="border-line border-b pb-5">
        <p className="ui-eyebrow text-brand text-xs">Field map</p>
        <h1 className="font-display text-ink mt-1.5 text-2xl font-extrabold tracking-tight">
          매장 지도
        </h1>
        <p className="text-muted mt-1 text-sm">
          전국 {stores.length}개 매장 / 마커를 클릭하면 상세로 이동합니다
        </p>
      </header>
      <div className="ui-card flex-1 overflow-hidden p-0">
        <StoreMap stores={stores} />
      </div>
    </div>
  )
}
