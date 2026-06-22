# Recharts - 차트 그리기

## 이게 뭐예요?

Recharts는 React에서 막대, 파이, 라인 같은 **차트를 그리는 라이브러리**입니다.
직접 그래프를 그리지 않고, 미리 만들어진 "부품(컴포넌트)"을 레고처럼 조립해서 만듭니다.

이 프로젝트에서는 대시보드(`/`)에 3가지 차트를 그립니다.

- 막대 차트: 지역별 매출 (`RegionBarChart`)
- 파이 차트: 지역별 매출 비중 (`RegionPieChart`)
- 라인 차트: 월별 매출 추이 (`MonthlyLineChart`)

## 어디에 있나요?

```
src/components/charts/RegionBarChart.jsx     막대
src/components/charts/RegionPieChart.jsx     파이
src/components/charts/MonthlyLineChart.jsx   라인
```

## 설치와 import

### 설치

```bash
npm install recharts
```

(이 프로젝트 기준 버전: `recharts ^3.8.1`)

### import

필요한 "부품"만 `recharts` 에서 골라 가져옵니다. 차트 종류마다 부품이 조금씩 다릅니다.

```jsx
// 막대 차트 (RegionBarChart)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

// 파이 차트 (RegionPieChart)
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

// 라인 차트 (MonthlyLineChart)
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
```

## 핵심 코드 뜯어보기

차트 하나의 뼈대만 보면 이렇게 단순합니다. (실제 파일에는 색/스타일 코드가 더 있지만,
핵심은 아래가 전부입니다.)

```jsx
<ResponsiveContainer
  width="100%"
  height={300}>
  <BarChart data={data}>
    <CartesianGrid /> {/* 배경 격자 */}
    <XAxis dataKey="region" /> {/* 가로축: data 의 region 값 */}
    <YAxis /> {/* 세로축: 숫자(매출) */}
    <Tooltip /> {/* 마우스를 올리면 값이 뜸 */}
    <Bar dataKey="total" /> {/* 막대: data 의 total 값으로 높이 */}
  </BarChart>
</ResponsiveContainer>
```

한 줄씩 풀면:

- `data` 는 객체 배열입니다. 예: `[{ region: '서울', total: 412300 }, ...]`
- `dataKey="region"` 은 "막대 이름표로 어떤 필드를 쓸지" 고르는 것 (가로축 글자)
- `dataKey="total"` 은 "막대 높이로 어떤 필드를 쓸지" 고르는 것 (숫자)
- 축, 격자, 툴팁, 막대를 **자식으로 끼워 넣어** 차트를 완성합니다.

파이와 라인도 **똑같은 조립 방식**이고, 데이터 부품 이름만 다릅니다.

```jsx
// 파이: PieChart 안에 Pie 를 넣고, 값은 value / 이름표는 name 으로 지정
<PieChart>
  <Pie data={data} dataKey="value" nameKey="name" />
</PieChart>
```

```jsx
// 라인: LineChart 안에 Line 을 넣고, 값은 value 로 지정
<LineChart data={data}>
  <Line dataKey="value" />
</LineChart>
```

## 꼭 기억할 포인트

1. **부품 조립**: 차트는 축/격자/툴팁/데이터(Bar, Line, Pie)를 자식으로 넣어 만든다.
2. **ResponsiveContainer 로 감싼다**: 부모 영역 크기에 맞춰 차트가 자동으로 늘어난다. (`width="100%"`)
3. **data 는 객체 배열, dataKey 로 필드를 고른다**: "어느 값을 그릴지"를 dataKey 가 정한다.
4. **표시 형식은 formatter 로만 바꾼다**: `tickFormatter`, `formatter` 는 보이는 글자만 예쁘게 바꿀 뿐, 데이터 자체는 그대로다.
5. **차트는 계산하지 않는다**: 이미 정리된 배열을 받아 "그리기만" 한다. 이 프로젝트는 서버 `/dashboard` 에서 집계된 값을 받아 그대로 넘긴다.

## 직접 바꿔보기

- `RegionBarChart.jsx` 의 `<Bar ... fill="url(#brandBar)" />` 를 `fill="#22c55e"` 로 바꿔 막대 색을 바꿔보기
- `height={300}` 을 `400` 으로 키워보기
- 라인 차트 `<Line type="monotone" .../>` 의 `type` 을 `"linear"` 로 바꿔 곡선 vs 직선 비교해보기
