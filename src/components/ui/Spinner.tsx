export default function Spinner({
  label = '불러오는 중...'
}: {
  label?: string
}) {
  return (
    <div className="text-muted flex items-center justify-center gap-3 p-10">
      <span className="border-line border-t-brand size-5 animate-spin rounded-full border-2" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
