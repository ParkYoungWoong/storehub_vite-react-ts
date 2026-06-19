import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { compactWon } from '@/lib/format'

export interface LinePoint {
  label: string // 'YYYY-MM'
  value: number
}

interface Props {
  data: LinePoint[]
  color?: string
  valueFormatter?: (value: number) => string
}

// 월별 추이 라인 차트 (대시보드 전체 추이 / 매장 상세 양쪽에서 재사용)
export default function MonthlyLineChart({
  data,
  color = '#6366f1',
  valueFormatter
}: Props) {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}>
      <LineChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12 }}
          tickFormatter={label => label.slice(2)}
        />
        <YAxis
          width={44}
          tick={{ fontSize: 12 }}
          tickFormatter={v => compactWon(Number(v))}
        />
        <Tooltip
          formatter={value =>
            valueFormatter
              ? valueFormatter(Number(value))
              : Number(value).toLocaleString('ko-KR')
          }
        />
        <Line
          type="monotone"
          dataKey="value"
          name="매출"
          stroke={color}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
