import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import type { RegionSales } from '@/lib/aggregate'
import { compactWon, formatEok } from '@/lib/format'

export default function RegionBarChart({ data }: { data: RegionSales[] }) {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}>
      <BarChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="region"
          tick={{ fontSize: 12 }}
        />
        <YAxis
          width={44}
          tick={{ fontSize: 12 }}
          tickFormatter={v => compactWon(Number(v))}
        />
        <Tooltip formatter={value => formatEok(Number(value))} />
        <Bar
          dataKey="total"
          name="매출"
          fill="#6366f1"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
