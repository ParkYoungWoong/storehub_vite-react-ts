# TanStack Table - 표(테이블) 만들기

## 이게 뭐예요?

TanStack Table은 **표에 기능(정렬, 검색, 페이지 나누기)을 붙여주는 라이브러리**입니다.

특이한 점은 **"헤드리스(headless)"** 라는 것. 즉 **기능만 주고, 실제 화면(HTML, CSS)은 우리가 직접 그립니다.**
그래서 `<table>`, `<tr>`, `<td>` 는 우리가 쓰고, "어떤 행을 보여줄지/정렬할지"는 라이브러리가 계산해 줍니다.

이 프로젝트에서는 매장 목록(`/stores`) 표에 씁니다. (검색 + 정렬 + 페이지네이션)

## 어디에 있나요?

```
src/components/table/StoreTable.tsx
```

## 설치와 import

### 설치

```bash
npm install @tanstack/react-table
```

(이 프로젝트 기준 버전: `@tanstack/react-table ^8.21.3`)

### import

```tsx
import {
  useReactTable,
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type SortingState
} from '@tanstack/react-table'
```

- `useReactTable`, `createColumnHelper`: 테이블/컬럼 만들기
- `get...RowModel`: 기본/정렬/검색/페이지 기능 켜기 (필요한 것만 넣는다)
- `flexRender`: 헤더와 셀을 화면에 그리기
- `SortingState`: 정렬 상태를 담는 타입(TypeScript)

## 핵심 코드 뜯어보기

크게 **3단계**입니다.

### 1단계 - 컬럼(열) 정의

```tsx
const columnHelper = createColumnHelper<Store>()

const columns = [
  columnHelper.accessor('name', { header: '매장명' }),
  columnHelper.accessor('totalSales', {
    header: '연 매출',
    cell: info => formatEok(info.getValue()) // 셀 표시 방법(가공)
  })
]
```

- `accessor('name')`: Store 데이터의 `name` 필드를 이 열의 값으로 쓴다.
- `header`: 열 제목.
- `cell`: 셀을 어떻게 보여줄지. 안 적으면 값을 그대로, 적으면 가공해서(여기선 금액 포맷) 보여준다.

### 2단계 - 테이블 만들기

```tsx
const table = useReactTable({
  data, // 보여줄 데이터 배열
  columns, // 위에서 정의한 열
  getCoreRowModel: getCoreRowModel(), // 기본 행 (필수)
  getSortedRowModel: getSortedRowModel(), // 정렬 기능 켜기
  getFilteredRowModel: getFilteredRowModel(), // 검색 기능 켜기
  getPaginationRowModel: getPaginationRowModel() // 페이지 기능 켜기
})
```

- `data` 와 `columns` 를 넣어 표를 만든다.
- 정렬/검색/페이지 같은 기능은 **해당 "RowModel" 을 넣어야 켜진다.** 빼면 그 기능이 없다.

### 3단계 - 화면에 그리기

```tsx
<tbody>
  {table.getRowModel().rows.map(row => (
    <tr key={row.id}>
      {row.getVisibleCells().map(cell => (
        <td key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </td>
      ))}
    </tr>
  ))}
</tbody>
```

- `table.getRowModel().rows`: **지금 화면에 보여줄 행들** (검색/정렬/페이지가 적용된 결과).
- `flexRender(...)`: 셀 내용을 실제로 그려주는 함수.
- `<table> / <tr> / <td>` 는 우리가 직접 쓴다 (헤드리스라서).

## 꼭 기억할 포인트

1. **헤드리스**: 기능만 제공, 화면(HTML/CSS)은 직접 그린다.
2. **3단계**: 컬럼 정의 -> `useReactTable` -> 렌더.
3. **기능은 RowModel 로 켠다**: 정렬을 쓰려면 `getSortedRowModel` 을 넣어야 한다.
4. **그릴 행은 항상 `table.getRowModel().rows` 에서 가져온다**: 원본 `data` 가 아니라, 가공된 결과를 그린다.
5. **`flexRender` 로 헤더와 셀을 그린다**.

> 참고: 실제 `StoreTable.tsx` 에는 검색어를 URL(`?q=`)과 맞추고 한글 입력(IME)을 처리하는 코드가 더 있습니다.
> 표의 핵심 흐름만 보려면 위 3단계에 집중하세요.

## 직접 바꿔보기

- `columns` 에 `columnHelper.accessor('region', { header: '지역' })` 한 줄을 추가해 지역 열 만들기
- `initialState: { pagination: { pageSize: 10 } }` 의 `10` 을 `5` 로 바꿔 한 페이지에 5개만 보기
- '매장명' 열 헤더를 클릭해 정렬이 되는지 확인하고, `getSortedRowModel` 줄을 잠깐 지우면 정렬이 멈추는지 보기
