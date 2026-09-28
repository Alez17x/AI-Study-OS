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

export const appNav = [
  { label: 'Dashboard', href: routes.app.dashboard, icon: '📊' },
  { label: 'Materias', href: routes.app.subjects, icon: '📚' },
  { label: 'Tareas', href: routes.app.tasks, icon: '✅' },
  { label: 'Calendario', href: routes.app.calendar, icon: '📅' },
  { label: 'Recursos', href: routes.app.resources, icon: '🗂️' },
  { label: 'Lyra', href: routes.app.lyra, icon: '🤖' },
  { label: 'Perfil', href: routes.app.profile, icon: '👤' },
] as const

export const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: '¿Qué es?', href: '#about' },
  { label: 'Funciones', href: '#features' },
  { label: 'Precios', href: '#pricing' },
] as const

export const footerLinks = [
  { label: 'Acerca de', href: '#about' },
  { label: 'Ayuda', href: '#features' },
  { label: 'Términos', href: '#pricing' },
  { label: 'Contacto', href: '#hero' },
] as const

export const stats = [
  { value: '50K+', label: 'Estudiantes activos' },
  { value: '1,200+', label: 'Cursos disponibles' },
  { value: '96%', label: 'Tasa de satisfacción' },
  { value: '4.9★', label: 'Valoración media' },
] as const

export const features = [
  { id: 'plan', icon: '📅', title: 'Planifica cada sesión', desc: 'Organiza tu tiempo con calendarios, horarios y objetivos de estudio.' },
  { id: 'progress', icon: '📊', title: 'Mide tu progreso', desc: 'Consulta estadísticas, identifica fortalezas y visualiza cómo evolucionas.' },
  { id: 'streak', icon: '🎯', title: 'Mantén la constancia', desc: 'Rachas, recordatorios y metas semanales para no perder el ritmo.' },
  { id: 'adaptive', icon: '🧠', title: 'Aprende a tu ritmo', desc: 'Contenido que se ajusta a tu desempeño y disponibilidad.' },
  { id: 'ai', icon: '🤖', title: 'Apóyate en Lyra', desc: 'Resuelve dudas y recibe recomendaciones según tu avance.' },
  { id: 'resources', icon: '📚', title: 'Centraliza tus recursos', desc: 'Apuntes, enlaces e imágenes en un solo lugar.' },
] as const

export const plans = [
  {
    id: 'free',
    name: 'Gratuito',
    price: '$0',
    period: 'para siempre',
    highlight: false,
    cta: 'Comenzar gratis',
    features: ['Hasta 3 espacios de estudio', 'Tareas y calendario', 'Estadísticas básicas', 'Lyra con consultas limitadas'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$9',
    period: 'por mes',
    highlight: true,
    cta: 'Empieza ahora',
    features: ['Espacios ilimitados', 'IA avanzada', 'Análisis detallados', 'Almacenamiento ampliado', 'Soporte premium'],
  },
  {
    id: 'team',
    name: 'Equipo',
    price: '$29',
    period: 'por mes',
    highlight: false,
    cta: 'Contactar ventas',
    features: ['Todo lo de Pro', 'Hasta 8 miembros', 'Espacios colaborativos', 'Recursos compartidos'],
  },
] as const

export const aboutBullets = [
  'Organiza, estudia y progresa desde una única plataforma.',
  'Herramientas para planificar, analizar y mejorar tu aprendizaje.',
  'Empieza gratis y desbloquea funciones avanzadas cuando las necesites.',
] as const

export const barHeights = [40, 65, 50, 80, 70, 90, 55]
export const barDays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const
export const dashCards = [
  { label: 'Horas hoy', value: '3h 20m', color: 'text-sky-400' },
  { label: 'Racha actual', value: '14 días 🔥', color: 'text-orange-400' },
  { label: 'Temas completados', value: '8 / 12', color: 'text-violet-400' },
  { label: 'Próxima meta', value: 'Mañana', color: 'text-emerald-400' },
] as const
