import { Link } from 'react-router-dom'
import { BrandMark } from '../ui'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-[#e8edf5] flex flex-col items-center justify-center">
      <Link to="/" className="flex items-center gap-2.5">
        <BrandMark />
        <span className="font-bold">NuwelTash</span>
      </Link>
      <h1 className="text-6xl">Bienvenido a NuwelTash</h1>
      <p className="text-xl">La mejor plataforma para estudiantes.</p>
    </div>
  )
}
