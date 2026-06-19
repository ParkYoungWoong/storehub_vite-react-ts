interface PanelProps {
  title?: string
  className?: string
  children: React.ReactNode
}

export default function Panel({ title, className = '', children }: PanelProps) {
  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-5 ${className}`}>
      {title && (
        <h2 className="mb-4 text-sm font-semibold text-slate-700">{title}</h2>
      )}
      {children}
    </section>
  )
}
