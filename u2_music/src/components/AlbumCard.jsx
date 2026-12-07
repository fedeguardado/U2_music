// AlbumCard (reutilizable): tarjeta con la portada y datos de un álbum.
import Cover from './Cover.jsx'

export default function AlbumCard({ album }) {
  return (
    <div className="vinyl-card rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
      <Cover src={album.cover} alt={`Portada de ${album.title}`} className="w-full aspect-square text-4xl" />
      <div className="p-3">
        <p className="font-bold text-white truncate">{album.title}</p>
        <p className="text-xs text-zinc-400">
          {album.year} · {album.tracks.length} canciones
        </p>
      </div>
    </div>
  )
}
