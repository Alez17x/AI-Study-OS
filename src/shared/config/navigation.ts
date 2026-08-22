export type NavLink = {
  label: string
  href: string
}

export type FooterLink = {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '#hero' },
  { label: '¿Qué es?', href: '#about' },
  { label: 'Funciones', href: '#features' },
  { label: 'Precios', href: '#pricing' },
]

export const footerLinks: FooterLink[] = [
  { label: 'Acerca de', href: '#about' },
  { label: 'Ayuda', href: '#features' },
  { label: 'Términos', href: '#pricing' },
  { label: 'Contacto', href: '#hero' },
]
