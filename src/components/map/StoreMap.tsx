import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap
} from 'react-leaflet'
import L from 'leaflet'
import { Link } from 'react-router'
import type { Store } from '@/types'

// 마커 전체가 한 화면에 보이도록 지도 범위를 맞추는 자식 컴포넌트
function FitToMarkers({ stores }: { stores: Store[] }) {
  const map = useMap()
  useEffect(() => {
    if (stores.length === 0) return
    const bounds = L.latLngBounds(
      stores.map(s => [s.lat, s.lng] as [number, number])
    )
    map.fitBounds(bounds, { padding: [40, 40] })
  }, [map, stores])
  return null
}

export default function StoreMap({ stores }: { stores: Store[] }) {
  return (
    <MapContainer
      center={[36.5, 127.8]} // 초기 중심(대한민국 중앙). 이후엔 FitToMarkers가 조정
      zoom={7}
      scrollWheelZoom
      className="h-full w-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {stores.map(store => (
        <Marker
          key={store.id}
          position={[store.lat, store.lng]}>
          <Popup>
            <div className="space-y-1">
              <p className="font-semibold">{store.name}</p>
              <p className="text-xs text-slate-500">
                {store.region} · {store.manager}
              </p>
              <Link
                to={`/stores/${store.id}`}
                className="text-xs font-medium text-indigo-600">
                상세 보기 →
              </Link>
            </div>
          </Popup>
          <Tooltip>{store.name}</Tooltip>
        </Marker>
      ))}
      <FitToMarkers stores={stores} />
    </MapContainer>
  )
}
