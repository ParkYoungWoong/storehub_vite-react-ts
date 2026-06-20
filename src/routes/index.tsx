import { createBrowserRouter, RouterProvider } from 'react-router'
import DefaultLayout from './layouts/Default'
import { requiresAuth } from './loaders/requiresAuth'
import { storesLoader, storeDetailLoader } from './loaders/stores'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import StoreList from './pages/StoreList'
import StoreDetail from './pages/StoreDetail'
import MapView from './pages/MapView'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />
  },
  {
    // 보호 레이아웃: loader 가드가 먼저 실행되어 미인증이면 /login 으로 보낸다
    element: <DefaultLayout />,
    loader: requiresAuth,
    children: [
      { index: true, element: <Dashboard />, loader: storesLoader },
      { path: 'stores', element: <StoreList />, loader: storesLoader },
      {
        path: 'stores/:id',
        element: <StoreDetail />,
        loader: storeDetailLoader
      },
      { path: 'map', element: <MapView />, loader: storesLoader }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}
