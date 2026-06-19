import { useRouteError, useNavigate, isRouteErrorResponse } from 'react-router'

// 라우트 loader가 던진 에러를 표시 (errorElement)
export default function RouteError() {
  const error = useRouteError()
  const navigate = useNavigate()

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : '알 수 없는 오류가 발생했습니다.'

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-12 text-center">
      <p className="text-4xl">⚠️</p>
      <h2 className="text-lg font-semibold text-slate-800">
        데이터를 불러오지 못했습니다
      </h2>
      <p className="text-sm text-slate-500">{message}</p>
      <p className="text-xs text-slate-400">
        json-server가 실행 중인지 확인하세요. (터미널에서 npm run server)
      </p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => navigate(0)}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          다시 시도
        </button>
        <button
          onClick={() => navigate('/')}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
          대시보드로
        </button>
      </div>
    </div>
  )
}
