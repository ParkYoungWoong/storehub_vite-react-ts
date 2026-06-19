import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import TheSidebar from '@/components/TheSidebar'
import TheHeader from '@/components/TheHeader'

// 보호 영역 레이아웃: 사이드바 + 헤더 + 본문(Outlet)
export default function DefaultLayout() {
  const navigation = useNavigation()
  const isLoading = navigation.state === 'loading'

  return (
    <div className="flex h-full">
      <TheSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TheHeader />
        <main className="relative flex-1 overflow-auto bg-slate-50 p-6">
          {/* 라우트 이동(loader 실행) 중 상단 진행 표시 */}
          {isLoading && (
            <div className="absolute inset-x-0 top-0 h-0.5 animate-pulse bg-slate-400" />
          )}
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
