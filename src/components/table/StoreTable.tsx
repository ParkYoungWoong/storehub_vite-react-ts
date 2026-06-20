import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  type SortingState
} from '@tanstack/react-table'
import type { Store } from '@/types'
import { storeTotalSales } from '@/lib/aggregate'
import { formatEok } from '@/lib/format'
import StatusBadge from '@/components/ui/StatusBadge'

const columnHelper = createColumnHelper<Store>()

const columns = [
  columnHelper.accessor('name', { header: '매장명' }),
  columnHelper.accessor('region', { header: '지역' }),
  columnHelper.accessor('manager', { header: '매니저' }),
  columnHelper.accessor('status', {
    header: '상태',
    cell: info => <StatusBadge status={info.getValue()} />
  }),
  columnHelper.accessor(row => storeTotalSales(row), {
    id: 'totalSales',
    header: '연 매출',
    cell: info => (
      <span className="font-display text-ink font-semibold tabular-nums">
        {formatEok(info.getValue())}
      </span>
    )
  })
]

export default function StoreTable({ data }: { data: Store[] }) {
  const navigate = useNavigate()
  // 검색어를 URL 쿼리스트링(?q=)과 동기화 -> 새로고침/공유에도 유지
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') ?? ''
  // 입력값은 로컬 state로 제어한다. URL 값을 input value로 바로 쓰면
  // 한글 IME 조합 중 value가 재설정되어 조합이 깨진다('안녕' -> 'ㅇㅏㄴㄴㅕㅇ').
  const [query, setQuery] = useState(urlQuery)
  const composingRef = useRef(false)
  const [sorting, setSorting] = useState<SortingState>([])

  // 뒤로가기/링크 등 외부에서 URL(q)이 바뀌면 입력값도 맞춘다. 조합 중에는 건너뛴다.
  useEffect(() => {
    if (!composingRef.current) setQuery(urlQuery)
  }, [urlQuery])

  // React Compiler는 TanStack Table이 반환하는 함수를 메모이즈할 수 없어
  // 이 컴포넌트의 자동 최적화만 건너뛴다(동작에는 문제 없음).
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter: urlQuery },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  })

  // 확정된 검색어를 URL에 반영 (조합이 끝났거나 IME가 아닌 입력일 때만 호출)
  function applyFilter(value: string) {
    setSearchParams(
      prev => {
        if (value) prev.set('q', value)
        else prev.delete('q')
        return prev
      },
      { replace: true }
    )
    table.setPageIndex(0) // 검색 시 첫 페이지로
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setQuery(value)
    // IME 조합 중에는 URL 갱신을 미뤄 input value 재설정으로 조합이 깨지지 않게 한다.
    if (!composingRef.current) applyFilter(value)
  }

  function handleCompositionStart() {
    composingRef.current = true
  }

  function handleCompositionEnd(
    event: React.CompositionEvent<HTMLInputElement>
  ) {
    composingRef.current = false
    applyFilter(event.currentTarget.value)
  }

  const { pageIndex, pageSize } = table.getState().pagination
  const filteredCount = table.getFilteredRowModel().rows.length

  return (
    <div className="space-y-4">
      <div className="relative w-80 max-w-full">
        <svg
          className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round">
          <circle
            cx="11"
            cy="11"
            r="7"
          />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          value={query}
          onChange={handleChange}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          placeholder="매장명 / 지역 / 매니저 검색"
          className="ui-input w-full py-2.5 pr-3 pl-9 text-sm"
        />
      </div>

      <div className="ui-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead className="border-line bg-canvas border-b">
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="text-muted hover:text-ink cursor-pointer px-4 py-3 text-left text-xs font-semibold whitespace-nowrap transition-colors select-none">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    <span className="text-brand">
                      {{ asc: ' ↑', desc: ' ↓' }[
                        header.column.getIsSorted() as string
                      ] ?? ''}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-line divide-y">
            {table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                onClick={() => navigate(`/stores/${row.original.id}`)}
                className="hover:bg-brand/[0.035] cursor-pointer transition-colors">
                {row.getVisibleCells().map(cell => (
                  <td
                    key={cell.id}
                    className="px-4 py-3 text-[#3f444b]">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-muted px-4 py-12 text-center">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-muted flex items-center justify-between text-sm">
        <span className="font-display tabular-nums">
          {filteredCount === 0
            ? '0 / 0'
            : `${pageIndex * pageSize + 1}-${Math.min(
                (pageIndex + 1) * pageSize,
                filteredCount
              )} / ${filteredCount}`}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="ui-btn ui-btn-ghost px-3 py-1.5 text-sm">
            이전
          </button>
          <span className="font-display text-ink px-1 text-sm font-semibold tabular-nums">
            {pageIndex + 1} / {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="ui-btn ui-btn-ghost px-3 py-1.5 text-sm">
            다음
          </button>
        </div>
      </div>
    </div>
  )
}
