// Página de INICIO (ruta "/")
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle.jsx'
import AlbumCard from '../components/AlbumCard.jsx'
import SongCard from '../components/SongCard.jsx'
import { ALBUMS } from '../data/u2Data.js'

export default function Home({ canciones, onPlay }) {
  // Las 4 primeras canciones de la lista (las agregadas aparecen primero)
  const recientes = canciones.slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-900">
        <div className="absolute inset-0 -z-10">
          <img src="/u2-promo-2026.jpg" alt="" className="w-full h-full object-cover opacity-25 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28">
          <h1 className="text-4xl sm:text-6xl font-black uppercase leading-none">
            U2 <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-300">_music</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-zinc-300 max-w-2xl">
            Escucha, organiza y agrega canciones de la discografía de U2 en tu propia biblioteca.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/biblioteca" className="px-6 py-3 rounded-xl bg-white text-zinc-950 font-bold text-sm hover:bg-zinc-200">
              Ir a mi biblioteca
            </Link>
            <Link to="/agregar" className="px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-700 font-bold text-sm hover:border-red-500">
              + Agregar canción
            </Link>
          </div>
        </div>
      </section>

      {/* Canciones recientes */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <SectionTitle etiqueta="Para ti" titulo="Canciones recientes" />
        {/* 1 columna en celular, 2 en pantallas medianas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {recientes.map((c) => (
            <SongCard key={c.id} cancion={c} onPlay={onPlay} />
          ))}
        </div>
      </section>

      {/* Álbumes */}
      <section className="max-w-6xl mx-auto px-4 pb-14">
        <SectionTitle
          etiqueta="Discografía"
          titulo="Álbumes de estudio"
          descripcion={`${ALBUMS.length} álbumes, de ${ALBUMS[0].year} a ${ALBUMS[ALBUMS.length - 1].year}.`}
        />
        {/* 2 columnas en celular, hasta 5 en computadora */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {ALBUMS.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>
    </>
  )
}
