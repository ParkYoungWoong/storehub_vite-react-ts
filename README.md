# StoreHub - 전국 매장 관리 대시보드 (강의 예제)

프랜차이즈 본사 관리자가 전국 지점의 위치/매출/현황을 보는 내부 대시보드 예제입니다.
커리큘럼 2일차 기술을 하나의 앱에서 실습하도록 구성했습니다.

> 이 `js` 브랜치는 TypeScript를 걷어낸 **순수 JavaScript 버전**입니다 (수강생용). TypeScript 버전은 `main` 브랜치를 참고하세요.

## 기술 스택

Vite + JavaScript + React 19(React Compiler) + Tailwind CSS + React Router(v7 Data Mode) + Zustand + TanStack Table + Recharts + React Leaflet + OpenStreetMap + axios + json-server(가짜 REST)

## 실행 방법

```bash
npm install

# json-server(가짜 API)와 Vite 개발 서버를 한 번에 실행
npm run dev
```

- 앱: http://localhost:5173
- 가짜 API(json-server): http://localhost:3003

따로 실행하려면 터미널 2개에서:

```bash
npm run watch-server   # json-server (포트 3003)
npm run watch-dev      # Vite 개발 서버
```

### 데모 로그인 계정

```
본사 관리자  아이디: admin    비밀번호: admin1234
매장 매니저  아이디: heropy   비밀번호: qwer1234
```

로그인하면 가짜 accessToken을 발급해 localStorage에 저장하고, 보호 라우트의 loader가 토큰을 검사합니다.

## 화면 흐름

```
로그인 → 대시보드(차트) → 매장 목록(테이블) → 매장 상세(지도+차트)
                                              ↑
                          매장 지도(다중 마커) ┘  (마커 팝업 → 상세)
```

| 경로          | 화면                                   | 핵심 라이브러리          |
| ------------- | -------------------------------------- | ------------------------ |
| `/login`      | 로그인                                 | Zustand(authStore)       |
| `/`           | 대시보드 (KPI + 막대/파이/라인 차트)   | Recharts                 |
| `/stores`     | 매장 목록 (검색/정렬/페이지네이션)     | TanStack Table           |
| `/stores/:id` | 매장 상세 (단일 마커 지도 + 월별 차트) | React Leaflet + Recharts |
| `/map`        | 전국 지도 (다중 마커 + 팝업)           | React Leaflet + OSM      |

## 폴더 구조

```
src/
  routes/
    index.jsx            createBrowserRouter (라우트 정의)
    layouts/Default.jsx  보호 레이아웃(사이드바+헤더+Outlet)
    loaders/             requiresAuth(인증 가드), stores(대시보드/매장 데이터 로더, axios 직접 호출)
    pages/               Login, Dashboard, StoreList, StoreDetail, MapView, NotFound
  components/
    Sidebar, Header
    table/StoreTable     TanStack Table
    charts/              RegionBarChart, RegionPieChart, MonthlyLineChart
    map/                 StoreMap(다중 마커), SingleMarkerMap(단일 마커)
    ui/                  Logo, NavIcon, PageHeader, Panel, StatusBadge
  stores/auth.js         Zustand 인증 스토어(persist)
  api/client.js          axios 인스턴스(baseURL = json-server)
  lib/                   format(금액 포맷), leaflet(마커 아이콘/타일 주소)
  utils/                 delay 등 공용 헬퍼
guides/                  핵심 라이브러리 주제별 학습 문서(recharts/react-leaflet/tanstack-table)
```

## 학습 가이드

핵심 라이브러리는 `guides/` 폴더에 주제별 문서로 정리돼 있습니다. 초급자 기준으로 핵심 코드만 발췌해 설명합니다.

- [guides/recharts.md](./guides/recharts.md) - 차트 (대시보드 막대/파이/라인)
- [guides/react-leaflet.md](./guides/react-leaflet.md) - 지도 (매장 상세/전국 지도)
- [guides/tanstack-table.md](./guides/tanstack-table.md) - 표 (매장 목록 테이블)

## 가짜 데이터

`db.json`에 전국 41개 매장(각 최근 12개월 매출)이 들어 있습니다.
데이터를 다시 만들려면:

```bash
npm run gen:db
```

## 참고

- json-server, OSM 타일은 학습/데모용입니다. 실서비스에는 사용하지 마세요.
- React Compiler가 켜져 있어 `useMemo`/`memo` 없이도 자동 최적화됩니다.
