import type { Plan } from './types'

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Gratuito',
    price: '$0',
    period: 'para siempre',
    features: [
      'Hasta 3 espacios de estudio',
      'Organización de tareas y calendario',
      'Estadísticas básicas de progreso',
      'IA con consultas limitadas',
      'Acceso a la comunidad',
    ],
    cta: 'Comenzar gratis',
    highlight: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$9',
    period: 'por mes',
    features: [
      'Espacios de estudio ilimitados',
      'IA avanzada con mayor capacidad',
      'Estadísticas y análisis detallados',
      'Almacenamiento ampliado para recursos',
      'Prioridad en nuevas funciones',
      'Soporte premium',
    ],
    cta: 'Empieza ahora',
    highlight: true,
  },
  {
    id: 'team',
    name: 'Equipo',
    price: '$29',
    period: 'por mes',
    features: [
      'Todo lo incluido en Pro',
      'Hasta 8 miembros por equipo',
      'Espacios colaborativos',
      'Estadísticas y progreso del equipo',
      'Biblioteca de recursos compartidos',
    ],
    cta: 'Contactar ventas',
    highlight: false,
  },
]
