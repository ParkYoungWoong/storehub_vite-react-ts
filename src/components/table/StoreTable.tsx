import { useState } from 'react'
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
      <span className="font-medium text-slate-700">
        {formatEok(info.getValue())}
      </span>
    )
  })
]

export default function StoreTable({ data }: { data: Store[] }) {
  const navigate = useNavigate()
  // 검색어를 URL 쿼리스트링(?q=)과 동기화 -> 새로고침/공유에도 유지
  const [searchParams, setSearchParams] = useSearchParams()
  const globalFilter = searchParams.get('q') ?? ''
  const [sorting, setSorting] = useState<SortingState>([])

  // React Compiler는 TanStack Table이 반환하는 함수를 메모이즈할 수 없어
  // 이 컴포넌트의 자동 최적화만 건너뛴다(동작에는 문제 없음).
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  })

  function handleSearch(value: string) {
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

  const { pageIndex, pageSize } = table.getState().pagination

  return (
    <div className="space-y-3">
      <input
        value={globalFilter}
        onChange={e => handleSearch(e.target.value)}
        placeholder="매장명 / 지역 / 매니저 검색"
        className="w-72 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer px-4 py-3 text-left font-medium select-none">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {{ asc: ' ▲', desc: ' ▼' }[
                      header.column.getIsSorted() as string
                    ] ?? null}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                onClick={() => navigate(`/stores/${row.original.id}`)}
                className="cursor-pointer border-t border-slate-100 hover:bg-slate-50">
                {row.getVisibleCells().map(cell => (
                  <td
                    key={cell.id}
                    className="px-4 py-3 text-slate-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-slate-400">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>
          전체 {table.getFilteredRowModel().rows.length}개 중{' '}
          {pageIndex * pageSize + 1}-
          {Math.min(
            (pageIndex + 1) * pageSize,
            table.getFilteredRowModel().rows.length
          )}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="rounded-md border border-slate-300 px-3 py-1 disabled:opacity-40">
            이전
          </button>
          <span className="px-2">
            {pageIndex + 1} / {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="rounded-md border border-slate-300 px-3 py-1 disabled:opacity-40">
            다음
          </button>
        </div>
      </div>
    </div>
  )
}
