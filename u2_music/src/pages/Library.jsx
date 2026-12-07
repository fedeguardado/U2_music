// Página BIBLIOTECA (ruta "/biblioteca")
// Estado local: busqueda (texto del buscador).
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle.jsx'
import SongCard from '../components/SongCard.jsx'

export default function Library({ canciones, onPlay, onDelete, cancionActual }) {
  const [busqueda, setBusqueda] = useState('')

  // Filtramos por título o álbum (sin importar mayúsculas/minúsculas)
  const texto = busqueda.toLowerCase()
  const filtradas = canciones.filter(
    (c) => c.titulo.toLowerCase().includes(texto) || c.album.toLowerCase().includes(texto)
  )

  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <SectionTitle
        etiqueta="Tu música"
        titulo="Biblioteca"
        descripcion={`Mostrando ${filtradas.length} de ${canciones.length} canciones.`}
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar canción o álbum..."
          className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-sm placeholder-zinc-500 focus:outline-none focus:border-red-500"
        />
        <Link to="/agregar" className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm text-center">
          + Agregar canción
        </Link>
      </div>

      {filtradas.length === 0 ? (
        <p className="text-center text-zinc-500 py-12">No se encontraron canciones.</p>
      ) : (
        <div className="space-y-3">
          {filtradas.map((c) => (
            <SongCard
              key={c.id}
              cancion={c}
              onPlay={onPlay}
              onDelete={onDelete}
              activa={cancionActual?.id === c.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}
