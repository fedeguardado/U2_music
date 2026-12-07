// Navbar: barra de navegación con enlaces a las rutas.
// Estado local: menuAbierto (para el menú en celular).
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/biblioteca', texto: 'Biblioteca' },
  { to: '/agregar', texto: 'Agregar canción' },
]

// Clases para resaltar el enlace de la página actual
function claseEnlace({ isActive }) {
  return isActive
    ? 'px-3 py-2 rounded-lg bg-red-600 text-white'
    : 'px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800'
}

export default function Navbar({ totalCanciones }) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-40 glass-nav">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" onClick={() => setMenuAbierto(false)}>
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-red-600 via-amber-600 to-zinc-900 flex items-center justify-center font-black text-xl border border-white/20">
            U2
          </div>
          <div className="leading-tight">
            <p className="font-extrabold tracking-widest uppercase">U2_music</p>
            <p className="text-[11px] text-zinc-400">{totalCanciones} canciones</p>
          </div>
        </Link>

        {/* Enlaces en computadora */}
        <nav className="hidden md:flex gap-2 text-sm font-medium">
          {enlaces.map((e) => (
            <NavLink key={e.to} to={e.to} end className={claseEnlace}>
              {e.texto}
            </NavLink>
          ))}
        </nav>

        {/* Botón hamburguesa en celular */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-zinc-300 hover:bg-zinc-800"
          aria-label="Abrir menú"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
      </div>

      {/* Menú desplegable en celular */}
      {menuAbierto && (
        <nav className="md:hidden bg-zinc-950 border-t border-zinc-800 flex flex-col gap-1 px-4 py-3">
          {enlaces.map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              end
              className={claseEnlace}
              onClick={() => setMenuAbierto(false)}
            >
              {e.texto}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
