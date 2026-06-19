import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-slate-100 text-center">
      <p className="text-6xl font-bold text-slate-800">404</p>
      <p className="text-slate-500">페이지를 찾을 수 없습니다.</p>
      <Link
        to="/"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
        대시보드로 돌아가기
      </Link>
    </div>
  )
}
