import { Link, useLoaderData } from 'react-router'
import type { storeDetailLoader } from '@/routes/loaders/stores'
import { storeTotalSales } from '@/lib/aggregate'
import { formatEok, formatManwon } from '@/lib/format'
import Panel from '@/components/ui/Panel'
import StatusBadge from '@/components/ui/StatusBadge'
import SingleMarkerMap from '@/components/map/SingleMarkerMap'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

type LoaderData = Awaited<ReturnType<typeof storeDetailLoader>>

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-400">{label}</dt>
      <dd className="font-medium text-slate-700">{value}</dd>
    </div>
  )
}

export default function StoreDetail() {
  const { store } = useLoaderData() as LoaderData
  const monthly = store.monthlySales.map(m => ({
    label: m.month,
    value: m.amount
  }))

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/stores"
          className="text-sm text-slate-400 hover:text-slate-600">
          ← 매장 목록
        </Link>
        <h1 className="mt-1 flex items-center gap-2 text-xl font-bold text-slate-800">
          {store.name}
          <StatusBadge status={store.status} />
        </h1>
        <p className="text-sm text-slate-500">
          {store.region} · {store.address}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="기본 정보">
          <dl className="grid grid-cols-2 gap-y-4 text-sm">
            <Info
              label="매니저"
              value={store.manager}
            />
            <Info
              label="연락처"
              value={store.phone}
            />
            <Info
              label="개점일"
              value={store.openedAt}
            />
            <Info
              label="연 매출"
              value={formatEok(storeTotalSales(store))}
            />
          </dl>
        </Panel>
        <Panel
          title="위치"
          className="overflow-hidden">
          <div className="h-72 overflow-hidden rounded-lg">
            <SingleMarkerMap store={store} />
          </div>
        </Panel>
      </div>

      <Panel title="월별 매출 추이">
        <MonthlyLineChart
          data={monthly}
          color="#22c55e"
          valueFormatter={formatManwon}
        />
      </Panel>
    </div>
  )
}
