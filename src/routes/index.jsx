import { createBrowserRouter, RouterProvider } from 'react-router'
import Default from './layouts/Default'
import Dashboard from './pages/Dashboard'
import StoreList from './pages/StoreList'
import StoreDetail from './pages/StoreDetail'
import MapView from './pages/MapView'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import { requiresAuth } from './loaders/requiresAuth'
import {
  dashboardLoader,
  storesLoader,
  storeDetailLoader
} from './loaders/stores'

const router = createBrowserRouter([
  {
    element: <Default />,
    loader: requiresAuth,
    children: [
      {
        path: '/',
        element: <Dashboard />,
        loader: dashboardLoader
      },
      {
        path: 'stores',
        element: <StoreList />,
        loader: storesLoader
      },
      {
        path: 'stores/:id',
        element: <StoreDetail />,
        loader: storeDetailLoader
      },
      {
        path: 'map',
        element: <MapView />,
        loader: storesLoader
      }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}
