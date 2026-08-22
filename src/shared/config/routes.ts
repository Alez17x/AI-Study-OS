/** Rutas de la aplicación (fuente única de verdad). */
export const routes = {
  home: '/',
  login: '/login',
  signup: '/signup',
  app: {
    root: '/app',
    dashboard: '/app',
    subjects: '/app/subjects',
    tasks: '/app/tasks',
    calendar: '/app/calendar',
    resources: '/app/resources',
    lyra: '/app/lyra',
    profile: '/app/profile',
  },
} as const

export type AppNavItem = {
  label: string
  href: string
  icon: string
}

export const appNavItems: AppNavItem[] = [
  { label: 'Dashboard', href: routes.app.dashboard, icon: '📊' },
  { label: 'Materias', href: routes.app.subjects, icon: '📚' },
  { label: 'Tareas', href: routes.app.tasks, icon: '✅' },
  { label: 'Calendario', href: routes.app.calendar, icon: '📅' },
  { label: 'Recursos', href: routes.app.resources, icon: '🗂️' },
  { label: 'Lyra', href: routes.app.lyra, icon: '🤖' },
  { label: 'Perfil', href: routes.app.profile, icon: '👤' },
]
