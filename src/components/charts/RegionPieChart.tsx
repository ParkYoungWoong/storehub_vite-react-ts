import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { formatEok } from '@/lib/format'

export interface PieDatum {
  name: string
  value: number
}

const COLORS = [
  '#6366f1',
  '#22c55e',
  '#f59e0b',
  '#ef4444',
  '#06b6d4',
  '#a855f7',
  '#94a3b8'
]

export default function RegionPieChart({ data }: { data: PieDatum[] }) {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}>
          {data.map((entry, i) => (
            <Cell
              key={entry.name}
              fill={COLORS[i % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip formatter={value => formatEok(Number(value))} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
