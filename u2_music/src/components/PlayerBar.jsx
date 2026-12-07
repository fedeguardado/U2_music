// PlayerBar: reproductor REAL con la vista previa (30 s) de iTunes.
//
// Estados:
//   previewUrl    -> enlace del audio que nos da iTunes
//   estado        -> 'cargando' | 'listo' | 'sin-preview' | 'error'
//   reproduciendo -> true/false (play o pausa)
//   segundos      -> tiempo actual del audio
//   total         -> duración del audio (normalmente 30 s)
//
// useRef: nos da acceso directo a la etiqueta <audio> para darle play() o pause().
import { useState, useEffect, useRef } from 'react'
import Cover from './Cover.jsx'
import { buscarPreview } from '../services/itunes.js'

// Convierte 7 -> "0:07"
function aTexto(segundos) {
  const min = Math.floor(segundos / 60)
  const seg = String(Math.floor(segundos % 60)).padStart(2, '0')
  return `${min}:${seg}`
}

export default function PlayerBar({ cancion, onClose }) {
  const audioRef = useRef(null)

  const [previewUrl, setPreviewUrl] = useState(null)
  const [estado, setEstado] = useState('cargando')
  const [reproduciendo, setReproduciendo] = useState(false)
  const [segundos, setSegundos] = useState(0)
  const [total, setTotal] = useState(30)

  // EFECTO 1: cada vez que cambia la canción, buscamos su vista previa en iTunes
  useEffect(() => {
    if (!cancion) return

    let cancelado = false // por si el usuario cambia de canción antes de que responda

    setEstado('cargando')
    setPreviewUrl(null)
    setSegundos(0)
    setReproduciendo(false)

    buscarPreview(cancion)
      .then((url) => {
        if (cancelado) return
        if (url) {
          setPreviewUrl(url)
          setEstado('listo')
          setReproduciendo(true) // empieza a sonar solo
        } else {
          setEstado('sin-preview')
        }
      })
      .catch(() => {
        if (!cancelado) setEstado('error')
      })

    // Limpieza: se ejecuta si la canción cambia antes de terminar la búsqueda
    return () => {
      cancelado = true
    }
  }, [cancion])

  // EFECTO 2: sincroniza el estado "reproduciendo" con el <audio> real
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !previewUrl) return

    if (reproduciendo) {
      // play() puede fallar si el navegador bloquea el sonido automático
      audio.play().catch(() => setReproduciendo(false))
    } else {
      audio.pause()
    }
  }, [reproduciendo, previewUrl])

  // Si no hay canción seleccionada, no mostramos nada
  if (!cancion) return null

  const porcentaje = total > 0 ? (segundos / total) * 100 : 0

  // Texto pequeño debajo del nombre, según el estado
  const mensajes = {
    cargando: 'Buscando vista previa…',
    listo: `${cancion.album} · vista previa de iTunes`,
    'sin-preview': 'Esta canción no tiene vista previa en iTunes',
    error: 'No se pudo conectar con iTunes',
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 glass-nav border-t border-white/10">
      {/* Etiqueta de audio invisible: es la que realmente suena */}
      {previewUrl && (
        <audio
          ref={audioRef}
          src={previewUrl}
          onTimeUpdate={(e) => setSegundos(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setTotal(e.currentTarget.duration)}
          onEnded={() => setReproduciendo(false)}
        />
      )}

      {/* Barra de progreso */}
      <div className="h-1 bg-zinc-800">
        <div className="h-full bg-gradient-to-r from-red-600 to-amber-500" style={{ width: `${porcentaje}%` }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <Cover src={cancion.portada} alt="" className="w-12 h-12 rounded-lg shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-white truncate">{cancion.titulo}</p>
          <p className={`text-xs truncate ${estado === 'listo' || estado === 'cargando' ? 'text-zinc-400' : 'text-amber-400'}`}>
            {mensajes[estado]}
          </p>
        </div>

        <span className="text-xs font-mono text-zinc-400 hidden sm:block">
          {aTexto(segundos)} / {aTexto(total)}
        </span>

        <button
          type="button"
          onClick={() => setReproduciendo(!reproduciendo)}
          disabled={estado !== 'listo'}
          className="w-11 h-11 rounded-full bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label={reproduciendo ? 'Pausar' : 'Reproducir'}
        >
          {estado === 'cargando' ? '…' : reproduciendo ? '❚❚' : '▶'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Cerrar reproductor"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
