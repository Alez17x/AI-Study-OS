import { createBrowserRouter, Route, RouterProvider } from 'react-router-dom'
import { DashboardPage, LandingPage, NotFoundPage } from './pages'

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/app', element: <DashboardPage /> },
  { path: '*', element: <NotFoundPage /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}