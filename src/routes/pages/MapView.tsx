import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreMap from '@/components/map/StoreMap'
import PageHeader from '@/components/ui/PageHeader'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function MapView() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="flex h-full flex-col space-y-5">
      <PageHeader
        eyebrow="Field map"
        title="매장 지도"
        description={`전국 ${stores.length}개 매장 / 마커를 클릭하면 상세로 이동합니다`}
      />
      <div className="ui-card flex-1 overflow-hidden p-0">
        <StoreMap stores={stores} />
      </div>
    </div>
  )
}
