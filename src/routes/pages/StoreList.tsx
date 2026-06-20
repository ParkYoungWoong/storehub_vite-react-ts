import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import StoreTable from '@/components/table/StoreTable'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

export default function StoreList() {
  const { stores } = useLoaderData() as LoaderData

  return (
    <div className="space-y-5">
      <header className="border-line border-b pb-5">
        <p className="ui-eyebrow text-brand text-xs">Directory</p>
        <h1 className="font-display text-ink mt-1.5 text-2xl font-extrabold tracking-tight">
          매장 목록
        </h1>
        <p className="text-muted mt-1 text-sm">
          총 {stores.length}개 매장 / 행을 클릭하면 상세로 이동합니다
        </p>
      </header>
      <StoreTable data={stores} />
    </div>
  )
}
