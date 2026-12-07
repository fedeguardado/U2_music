// SongCard (reutilizable): muestra una canción.
// Se usa en Inicio y en Biblioteca. El botón eliminar solo aparece si recibe onDelete.
import Cover from './Cover.jsx'

export default function SongCard({ cancion, onPlay, onDelete, activa }) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
        activa ? 'bg-red-950/40 border-red-600/60' : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-600'
      }`}
    >
      <Cover src={cancion.portada} alt={`Portada de ${cancion.album}`} className="w-14 h-14 rounded-lg shrink-0" />

      {/* min-w-0 + truncate: corta textos largos sin romper el diseño en celular */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white truncate">{cancion.titulo}</p>
        <p className="text-xs text-zinc-400 truncate">
          {cancion.album} · {cancion.anio}
        </p>
      </div>

      <span className="text-xs font-mono text-zinc-500 hidden sm:block">{cancion.duracion}</span>

      <button
        type="button"
        onClick={() => onPlay(cancion)}
        className="w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-amber-600 text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        aria-label={`Reproducir ${cancion.titulo}`}
      >
        ▶
      </button>

      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(cancion.id)}
          className="w-10 h-10 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-red-400 flex items-center justify-center cursor-pointer"
          aria-label={`Eliminar ${cancion.titulo}`}
        >
          🗑
        </button>
      )}
    </div>
  )
}
