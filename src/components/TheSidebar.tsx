import { NavLink } from 'react-router'

const navItems = [
  { to: '/', label: '대시보드', end: true },
  { to: '/stores', label: '매장 목록', end: false },
  { to: '/map', label: '매장 지도', end: false }
]

export default function TheSidebar() {
  return (
    <aside className="flex w-56 flex-col bg-slate-900 text-slate-100">
      <div className="flex h-14 items-center gap-2 px-5 text-lg font-bold">
        <span>🏪</span>
        <span>StoreHub</span>
      </div>
      <nav className="flex flex-col gap-1 px-3 py-4">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`
            }>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
