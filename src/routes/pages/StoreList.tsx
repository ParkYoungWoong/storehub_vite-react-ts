import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreTable from '@/components/table/StoreTable'
import PageHeader from '@/components/ui/PageHeader'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function StoreList() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Directory"
        title="매장 목록"
        description={`총 ${stores.length}개 매장 / 행을 클릭하면 상세로 이동합니다`}
      />
      <StoreTable data={stores} />
    </div>
  )
}
