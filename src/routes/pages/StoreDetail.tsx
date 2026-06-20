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
      <dt className="text-muted text-xs font-medium">{label}</dt>
      <dd className="text-ink mt-1 text-sm font-semibold">{value}</dd>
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
      <header className="border-line border-b pb-5">
        <Link
          to="/stores"
          className="ui-eyebrow text-muted hover:text-brand text-xs transition-colors">
          ← Directory
        </Link>
        <h1 className="font-display text-ink mt-2 flex flex-wrap items-center gap-3 text-2xl font-extrabold tracking-tight">
          {store.name}
          <StatusBadge status={store.status} />
        </h1>
        <p className="text-muted mt-1 text-sm">
          {store.region} / {store.address}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="기본 정보">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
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
          <div className="border-line h-72 overflow-hidden rounded-xl border">
            <SingleMarkerMap store={store} />
          </div>
        </Panel>
      </div>

      <Panel title="월별 매출 추이">
        <MonthlyLineChart
          data={monthly}
          color="#1565f5"
          valueFormatter={formatManwon}
        />
      </Panel>
    </div>
  )
}
