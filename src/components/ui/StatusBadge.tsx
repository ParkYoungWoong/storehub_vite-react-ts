import type { StoreStatus } from '@/types'

const styles: Record<StoreStatus, string> = {
  운영중: 'bg-emerald-100 text-emerald-700',
  휴점: 'bg-slate-200 text-slate-500'
}

export default function StatusBadge({ status }: { status: StoreStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  )
}
