// Cover (reutilizable): muestra la portada de un álbum.
// Estado: fallo -> si la imagen no carga, mostramos un cuadro con la nota ♪.
import { useState } from 'react'

export default function Cover({ src, alt, className = '' }) {
  const [fallo, setFallo] = useState(false)

  if (fallo || !src) {
    return (
      <div className={`bg-gradient-to-br from-red-700 to-amber-600 flex items-center justify-center text-white text-xl ${className}`}>
        ♪
      </div>
    )
  }

  return <img src={src} alt={alt} onError={() => setFallo(true)} className={`object-cover ${className}`} />
}
