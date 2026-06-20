import L from 'leaflet'
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

// Vite 번들 환경에서 Leaflet 기본 마커 아이콘 경로가 깨지는 고전 이슈 해결.
// 이 모듈을 앱 진입부(main.tsx)에서 한 번 import 한다.
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl })

// 브랜드 그래디언트 마커. 스타일은 index.css(.map-marker).
export const mapIcon = L.divIcon({
  className: 'map-marker',
  html: '<span></span>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -9],
  tooltipAnchor: [10, 0]
})
