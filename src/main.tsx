import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'
import './index.css'
import Router from './routes'

createRoot(document.getElementById('root')!).render(<Router />)
