# React Leaflet - 지도 그리기

## 이게 뭐예요?

React Leaflet은 React에서 **지도를 그리는 라이브러리**입니다. (지도 엔진 Leaflet을 React용으로 감싼 것)
차트와 똑같이, 지도도 "부품(컴포넌트)"을 조립해서 만듭니다.

이 프로젝트에서는 지도를 2곳에서 씁니다.

- 매장 상세(`/stores/:id`): 마커 1개짜리 지도 (`SingleMarkerMap`)
- 전국 지도(`/map`): 매장 수십 개를 마커로 찍은 지도 (`StoreMap`)

## 어디에 있나요?

```
src/components/map/SingleMarkerMap.tsx   단일 마커
src/components/map/StoreMap.tsx          다중 마커
src/lib/leaflet.ts                       커스텀 마커 모양(mapIcon)
```

## 설치와 import

### 설치

```bash
npm install react-leaflet leaflet
npm install -D @types/leaflet
```

- `react-leaflet`: React용 지도 컴포넌트 (우리가 직접 쓰는 것)
- `leaflet`: 실제 지도 엔진. react-leaflet 이 내부에서 사용하므로 **같이 설치해야** 한다.
- `@types/leaflet`: 타입(TypeScript) 정보, 개발용(`-D`)

(이 프로젝트 기준 버전: `react-leaflet ^5.0.0`, `leaflet ^1.9.4`)

### import

```tsx
// 지도 CSS - 이거 빼먹으면 지도가 깨져 보입니다! (앱 진입부 main.tsx 에서 한 번만)
import 'leaflet/dist/leaflet.css'

// 단일 마커 지도 (SingleMarkerMap)
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

// 다중 마커 + 화면 자동 맞춤 (StoreMap)
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap
} from 'react-leaflet'
import L from 'leaflet' // 좌표 범위 계산(latLngBounds) 등에 사용
```

## 핵심 코드 뜯어보기

가장 단순한 단일 마커 지도(`SingleMarkerMap`)가 지도의 기본 뼈대입니다.

```tsx
<MapContainer
  center={[store.lat, store.lng]}
  zoom={16}
  className="h-full w-full">
  <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
  <Marker
    position={[store.lat, store.lng]}
    icon={mapIcon}>
    <Popup>{store.name}</Popup>
  </Marker>
</MapContainer>
```

한 줄씩 풀면:

- `MapContainer`: 지도 영역 그 자체. `center=[위도, 경도]` 가 처음 보이는 중심, `zoom` 은 숫자가 클수록 확대.
- `TileLayer`: 지도 그림을 채우는 조각(타일) 이미지. 여기선 무료인 OpenStreetMap 타일을 씁니다.
- `Marker`: 지도에 꽂는 핀. `position=[위도, 경도]` 위치에 찍힙니다. `icon` 으로 모양을 지정.
- `Popup`: 마커를 **클릭하면** 뜨는 말풍선.

### 잠깐, URL 의 `{z}/{x}/{y}` 는 뭐예요?

지도는 한 장의 큰 이미지가 아니라, **작은 정사각형 조각(타일)을 격자로 이어 붙인 것**입니다.
`{z}/{x}/{y}` 는 "어느 조각인지"를 가리키는 번호예요.

- `{z}`: 확대 단계. 작으면 멀리(전 세계), 크면 가까이. z 가 1 오를 때마다 조각이 4배로 잘게 쪼개진다.
- `{x}`: 가로 칸 번호 (왼쪽 0 부터)
- `{y}`: 세로 칸 번호 (맨 위 0 부터)

```
z=1 일 때 (2x2 = 4조각)        틀:   .../{z}/{x}/{y}.png
   x=0    x=1                  실제: .../16/57434/25182.png
y=0 [   ]  [   ]
y=1 [   ]  [   ]
```

우리는 이 "틀"만 주면 됩니다. 화면에 필요한 조각의 z/x/y 계산과 이미지 다운로드는 **Leaflet 이 알아서** 합니다.
(`center` 로 위치, `zoom` 으로 `{z}` 만 정하면 끝)

마커를 여러 개 찍으려면 배열을 `map` 으로 돌려 `Marker` 를 여러 개 만들면 됩니다. (`StoreMap`)

```tsx
{
  stores.map(store => (
    <Marker
      key={store.id}
      position={[store.lat, store.lng]}
      icon={mapIcon}>
      <Popup>{store.name}</Popup>
      <Tooltip>{store.name}</Tooltip> {/* 마우스를 올리면 뜨는 말풍선 */}
    </Marker>
  ))
}
```

`mapIcon` 은 기본 파란 핀 대신 **HTML/CSS로 직접 그린 커스텀 마커**입니다. `src/lib/leaflet.ts` 에 한 번만 정의해 두고 가져다 씁니다.

## 꼭 기억할 포인트

1. **부품 조립**: `MapContainer` 안에 `TileLayer`(지도 그림) + `Marker`(핀)를 넣는다.
2. **좌표는 항상 `[위도(lat), 경도(lng)]` 순서**: 순서를 바꾸면 엉뚱한 곳에 찍힌다.
3. **부모에 높이가 없으면 지도가 안 보인다**: `className="h-full w-full"` 처럼 크기를 꼭 줘야 한다.
4. **마커 여러 개는 `배열.map` + `key`**: 리스트를 그릴 땐 항상 `key` 를 넣는다.
5. **마커 모양은 `icon` 으로 바꾼다**: 이 프로젝트는 `mapIcon`(커스텀) 사용.

> 심화: `StoreMap` 의 `FitToDefaultRegion` 은 `useMap()` 으로 지도를 직접 잡아서
> `fitBounds()` 로 "마커들이 한 화면에 들어오게" 자동 조정합니다. 지금은 "이런 것도 된다" 정도만 알면 됩니다.

## 직접 바꿔보기

- `SingleMarkerMap.tsx` 의 `zoom={16}` 을 `10` 으로 바꿔 더 멀리서 보기
- `Popup` 안의 내용을 매장명 대신 매장명 + 지역으로 바꿔보기
- `center` 좌표를 다른 도시 좌표로 바꿔 처음 보이는 위치 바꿔보기
