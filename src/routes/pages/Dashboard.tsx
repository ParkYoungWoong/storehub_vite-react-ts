import { useLoaderData } from 'react-router'
import type { storesLoader } from '@/routes/loaders/stores'
import {
  aggregateByRegion,
  aggregateByMonth,
  storeTotalSales
} from '@/lib/aggregate'
import { formatEok } from '@/lib/format'
import Panel from '@/components/ui/Panel'
import Logo from '@/components/ui/Logo'
import RegionBarChart from '@/components/charts/RegionBarChart'
import RegionPieChart from '@/components/charts/RegionPieChart'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

type LoaderData = Awaited<ReturnType<typeof storesLoader>>

function KpiCard({
  label,
  value,
  code,
  hero = false,
  index = 0
}: {
  label: string
  value: string
  code: string
  hero?: boolean
  index?: number
}) {
  return (
    <div
      className={`ui-card ui-lift ui-rise relative overflow-hidden p-5 ${
        hero ? 'brand-gradient border-transparent text-white' : ''
      }`}
      style={{ animationDelay: `${index * 70}ms` }}>
      <div className="flex items-center justify-between">
        <p
          className={`text-sm font-medium ${hero ? 'text-white/85' : 'text-muted'}`}>
          {label}
        </p>
        <span
          className={`ui-eyebrow text-[10px] ${hero ? 'text-white/70' : 'text-brand'}`}>
          {code}
        </span>
      </div>
      <p
        className={`font-display mt-3 text-3xl font-extrabold tracking-tight tabular-nums ${
          hero ? 'text-white' : 'text-ink'
        }`}>
        {value}
      </p>
      {hero && (
        <Logo className="pointer-events-none absolute -right-4 -bottom-5 size-24 text-white opacity-20" />
      )}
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
      <header className="border-line border-b pb-5">
        <p className="ui-eyebrow text-brand text-xs">Overview</p>
        <h1 className="font-display text-ink mt-1.5 text-2xl font-extrabold tracking-tight">
          대시보드
        </h1>
        <p className="text-muted mt-1 text-sm">
          전국 매장 운영 현황을 한눈에 확인하세요.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="전체 매장"
          value={`${stores.length}곳`}
          code="All"
          index={0}
        />
        <KpiCard
          label="운영중"
          value={`${activeCount}곳`}
          code="Live"
          index={1}
        />
        <KpiCard
          label="연 매출 합계"
          value={formatEok(totalSales)}
          code="Gross"
          hero
          index={2}
        />
        <KpiCard
          label="매장 평균"
          value={formatEok(Math.round(totalSales / stores.length))}
          code="Avg"
          index={3}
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
