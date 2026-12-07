// Lista inicial de canciones de U2_music.
// Se construye a partir de los álbumes del proyecto base (u2Data.js):
// tomamos las 3 primeras canciones de cada álbum.
import { ALBUMS } from './u2Data.js'

export const cancionesIniciales = ALBUMS.flatMap((album) =>
  album.tracks.slice(0, 3).map((track) => ({
    id: `${album.id}-${track.num}`, // id único: "álbum-número"
    titulo: track.title,
    album: album.title,
    anio: album.year,
    duracion: track.duration,
    portada: album.cover,
  }))
)
