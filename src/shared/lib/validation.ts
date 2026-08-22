const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email.trim())
}

export function validatePassword(password: string) {
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
  return null
}
