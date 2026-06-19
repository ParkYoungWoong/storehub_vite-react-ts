export default function Spinner({
  label = '불러오는 중...'
}: {
  label?: string
}) {
  return (
    <div className="flex items-center justify-center gap-3 p-10 text-slate-500">
      <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
