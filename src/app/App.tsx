import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProviders } from './providers'
import { ProtectedRoute } from './ProtectedRoute'
import { ScrollToTop } from './ScrollToTop'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { DashboardPage } from '@/pages/dashboard'
import { SubjectsPage } from '@/pages/subjects'
import { TasksPage } from '@/pages/tasks'
import { CalendarPage } from '@/pages/calendar'
import { ResourcesPage } from '@/pages/resources'
import { LyraPage } from '@/pages/lyra'
import { ProfilePage } from '@/pages/profile'
import { NotFoundPage } from '@/pages/not-found'
import { AppShell } from '@/widgets/app-shell'
import { routes } from '@/shared/config/routes'

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-sky-400 focus:text-[#0a0d14] focus:font-bold focus:text-sm"
      >
        Saltar al contenido
      </a>
      <Routes>
        <Route path={routes.home} element={<LandingPage />} />
        <Route path={routes.login} element={<LoginPage />} />
        <Route path={routes.signup} element={<SignupPage />} />

        <Route
          path={routes.app.root}
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="subjects" element={<SubjectsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="lyra" element={<LyraPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  )
}
