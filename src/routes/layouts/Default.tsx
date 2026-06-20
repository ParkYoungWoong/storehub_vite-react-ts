import { Outlet, ScrollRestoration } from 'react-router'
import TheSidebar from '@/components/TheSidebar'
import TheHeader from '@/components/TheHeader'

// 보호 영역 레이아웃: 사이드바 + 헤더 + 본문(Outlet)
export default function DefaultLayout() {
  return (
    <div className="bg-canvas flex h-full">
      <TheSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="brand-ribbon shrink-0" />
        <TheHeader />
        <main className="relative flex-1 overflow-auto p-6 md:p-8">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
