import { NavLink } from 'react-router'
import Logo from '@/components/ui/Logo'

type IconName = 'grid' | 'list' | 'pin'

function NavIcon({ name }: { name: IconName }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const
  }
  if (name === 'grid')
    return (
      <svg {...common}>
        <rect
          x="3"
          y="3"
          width="7"
          height="7"
          rx="1.5"
        />
        <rect
          x="14"
          y="3"
          width="7"
          height="7"
          rx="1.5"
        />
        <rect
          x="14"
          y="14"
          width="7"
          height="7"
          rx="1.5"
        />
        <rect
          x="3"
          y="14"
          width="7"
          height="7"
          rx="1.5"
        />
      </svg>
    )
  if (name === 'list')
    return (
      <svg {...common}>
        <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
      </svg>
    )
  return (
    <svg {...common}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <circle
        cx="12"
        cy="10"
        r="2.5"
      />
    </svg>
  )
}

const navItems: {
  to: string
  label: string
  code: string
  icon: IconName
  end: boolean
}[] = [
  { to: '/', label: '대시보드', code: 'Overview', icon: 'grid', end: true },
  {
    to: '/stores',
    label: '매장 목록',
    code: 'Directory',
    icon: 'list',
    end: false
  },
  { to: '/map', label: '매장 지도', code: 'Field map', icon: 'pin', end: false }
]

export default function TheSidebar() {
  return (
    <aside className="border-line bg-surface flex w-64 flex-col border-r">
      <div className="flex h-[68px] items-center gap-3 px-5">
        <Logo className="text-brand size-8 shrink-0" />
        <div className="leading-none">
          <p className="font-display text-ink text-base font-extrabold tracking-tight">
            StoreHub
          </p>
          <p className="text-muted mt-1 text-[11px] font-medium">운영 콘솔</p>
        </div>
      </div>
      <div className="bg-line mx-5 h-px" />

      <nav className="flex flex-col gap-1 p-3">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                isActive
                  ? 'bg-brand/8 text-brand'
                  : 'text-muted hover:text-ink hover:bg-black/[0.04]'
              }`
            }>
            <NavIcon name={item.icon} />
            <span className="flex-1 text-sm font-semibold">{item.label}</span>
            <span className="font-display text-[10px] tracking-wide text-current/55">
              {item.code}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-4">
        <div className="border-line bg-canvas rounded-xl border px-4 py-3">
          <p className="text-muted text-[11px] leading-relaxed">
            <span className="text-ink font-semibold">StoreHub</span> 매장 운영
            대시보드
            <br />
            학습용 예제 프로젝트
          </p>
        </div>
      </div>
    </aside>
  )
}
