// Servicio para buscar la VISTA PREVIA (30 s) de una canción en la API gratis de iTunes.
//
// Ojo: no llamamos directo a "https://itunes.apple.com" porque el navegador a veces
// lo bloquea (CORS). En su lugar llamamos a "/itunes/...", una ruta de NUESTRO sitio
// que reenvía la petición a iTunes:
//   - En tu compu (pnpm dev): lo hace el "proxy" de vite.config.js
//   - En Netlify: lo hace public/_redirects
//   - En Vercel: lo hace vercel.json

// "Memoria" para no volver a buscar una canción que ya buscamos
const cache = {}

export async function buscarPreview(cancion) {
  const clave = cancion.id
  if (clave in cache) return cache[clave]

  // Ejemplo: /itunes/search?term=U2%20I%20Will%20Follow&entity=song&limit=10
  const termino = encodeURIComponent(`U2 ${cancion.titulo}`)
  const respuesta = await fetch(`/itunes/search?term=${termino}&entity=song&limit=10&country=us`)

  if (!respuesta.ok) throw new Error('No se pudo conectar con iTunes')

  const datos = await respuesta.json()

  // Nos quedamos solo con resultados de U2 que traen audio de vista previa
  const deU2 = datos.results.filter((r) => r.artistName === 'U2' && r.previewUrl)

  // Preferimos la versión del mismo álbum; si no está, la primera de U2
  const delMismoAlbum = deU2.find((r) =>
    r.collectionName.toLowerCase().includes(cancion.album.toLowerCase())
  )
  const elegido = delMismoAlbum || deU2[0]

  const url = elegido ? elegido.previewUrl : null
  cache[clave] = url
  return url
}
