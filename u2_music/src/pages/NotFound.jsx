// Página 404: se muestra si la ruta no existe
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-6xl font-black text-red-500">404</p>
      <p className="mt-2 text-zinc-400">Esta página no existe.</p>
      <Link to="/" className="inline-block mt-6 px-6 py-3 rounded-xl bg-white text-zinc-950 font-bold text-sm">
        Volver al inicio
      </Link>
    </section>
  )
}
