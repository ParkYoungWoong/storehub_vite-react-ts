import L from 'leaflet'
// Vite 는 이미지 import 를 "번들된 최종 URL 문자열"로 바꿔 준다.
// 즉 아래 iconUrl 등은 해시가 붙은, 실제로 접근 가능한 경로 문자열이 된다.
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

// [Leaflet + 번들러 고전 이슈] 기본 마커 아이콘이 깨지는 문제를 해결한다.
// 평소 Leaflet 은 내부 메서드 _getIconUrl 로 'marker-icon.png' 같은 파일명을
// 상대경로로 추측해서 불러온다. 그런데 Vite/Webpack 으로 번들하면 그 상대경로가
// 더 이상 맞지 않아 마커 이미지가 안 보인다.
// 해결책은 두 단계다.
//   1) 경로를 추측하는 _getIconUrl 을 통째로 지워서 자동 추측을 막는다.
//   2) 위에서 import 한 정확한 URL 들을 기본 아이콘 옵션에 직접 주입한다.
// as { _getIconUrl?: unknown } 캐스팅은 _getIconUrl 이 Leaflet 공식 타입에는
// 없는 내부(private) 속성이라, delete 시 TS 에러를 피하기 위한 것이다.
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl })
// 위 두 줄은 이 모듈이 import 되는 순간 1회 실행되는 부수효과(side effect)다.
// 그래서 앱 진입부(main.tsx)에서 이 파일을 한 번 import 해 두기만 하면 된다.

// 브랜드 그래디언트 마커. 이미지가 아니라 HTML 요소로 그리는 커스텀 마커(divIcon)다.
// 실제 모양과 색은 index.css 의 .map-marker 클래스가 담당하고,
// 여기서는 크기와 기준점(anchor) 좌표만 정의한다.
export const mapIcon = L.divIcon({
  className: 'map-marker',
  html: '<span></span>',
  iconSize: [16, 16], // 마커 박스 크기 (가로 16, 세로 16 px)
  iconAnchor: [8, 8], // 지도 좌표에 닿는 기준점. 크기의 절반이라 마커가 좌표 정중앙에 온다.
  popupAnchor: [0, -9], // 팝업이 뜨는 위치(기준점 대비). 위로 9px 올려 마커 위쪽에 표시.
  tooltipAnchor: [10, 0] // 툴팁 위치(기준점 대비). 오른쪽으로 10px.
})
