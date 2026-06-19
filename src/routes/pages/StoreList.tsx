import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreTable from '@/components/table/StoreTable'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function StoreList() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">매장 목록</h1>
        <p className="text-sm text-slate-500">
          총 {stores.length}개 매장 · 행을 클릭하면 상세로 이동합니다
        </p>
      </div>
      <StoreTable data={stores} />
    </div>
  )
}
