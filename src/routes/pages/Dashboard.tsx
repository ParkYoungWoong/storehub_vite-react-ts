import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import {
  aggregateByRegion,
  aggregateByMonth,
  storeTotalSales
} from '@/lib/aggregate'
import { formatEok } from '@/lib/format'
import Panel from '@/components/ui/Panel'
import RegionBarChart from '@/components/charts/RegionBarChart'
import RegionPieChart from '@/components/charts/RegionPieChart'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  )
}

export default function Dashboard() {
  const { stores } = useLoaderData() as LoaderData

  const totalSales = stores.reduce((acc, s) => acc + storeTotalSales(s), 0)
  const activeCount = stores.filter(s => s.status === '운영중').length
  const regionSales = aggregateByRegion(stores)
  const monthly = aggregateByMonth(stores).map(m => ({
    label: m.month,
    value: m.total
  }))

  // 파이 차트: 상위 6개 지역 + 나머지는 '기타'로 합산
  const top = regionSales
    .slice(0, 6)
    .map(r => ({ name: r.region, value: r.total }))
  const restTotal = regionSales.slice(6).reduce((acc, r) => acc + r.total, 0)
  const pieData =
    restTotal > 0 ? [...top, { name: '기타', value: restTotal }] : top

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-slate-800">대시보드</h1>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="전체 매장"
          value={`${stores.length}곳`}
        />
        <KpiCard
          label="운영중"
          value={`${activeCount}곳`}
        />
        <KpiCard
          label="연 매출 합계"
          value={formatEok(totalSales)}
        />
        <KpiCard
          label="매장 평균"
          value={formatEok(Math.round(totalSales / stores.length))}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="지역별 매출">
          <RegionBarChart data={regionSales} />
        </Panel>
        <Panel title="지역별 매출 비중">
          <RegionPieChart data={pieData} />
        </Panel>
        <Panel
          title="월별 전체 매출 추이"
          className="lg:col-span-2">
          <MonthlyLineChart
            data={monthly}
            valueFormatter={formatEok}
          />
        </Panel>
      </div>
    </div>
  )
}
