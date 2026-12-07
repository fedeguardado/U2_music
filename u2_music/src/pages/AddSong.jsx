// Página AGREGAR CANCIÓN (ruta "/agregar")
// FORMULARIO con validaciones: no permite enviar campos vacíos.
// Estados: formulario (valores), errores (mensajes), exito (aviso verde).
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle.jsx'
import { ALBUMS } from '../data/u2Data.js'

// Valores iniciales (formulario vacío)
const formularioVacio = { titulo: '', album: '', duracion: '' }

// Revisa los campos y devuelve un objeto con los errores encontrados
function validar(form) {
  const errores = {}

  if (form.titulo.trim() === '') {
    errores.titulo = 'El título es obligatorio.'
  } else if (form.titulo.trim().length < 2) {
    errores.titulo = 'El título debe tener al menos 2 letras.'
  }

  if (form.album === '') {
    errores.album = 'Selecciona un álbum.'
  }

  if (form.duracion.trim() === '') {
    errores.duracion = 'La duración es obligatoria.'
  } else if (!/^\d{1,2}:[0-5]\d$/.test(form.duracion.trim())) {
    // Formato minutos:segundos, por ejemplo 4:13
    errores.duracion = 'Usa el formato minutos:segundos (ej. 4:13).'
  }

  return errores
}

export default function AddSong({ onAdd }) {
  const [formulario, setFormulario] = useState(formularioVacio)
  const [errores, setErrores] = useState({})
  const [exito, setExito] = useState('')

  // EFECTO: el mensaje de éxito desaparece solo después de 3 segundos
  useEffect(() => {
    if (!exito) return
    const temporizador = setTimeout(() => setExito(''), 3000)
    return () => clearTimeout(temporizador)
  }, [exito])

  // Se ejecuta cada vez que el usuario escribe en un campo
  function manejarCambio(e) {
    const { name, value } = e.target
    setFormulario({ ...formulario, [name]: value })
    setErrores({ ...errores, [name]: '' }) // borra el error de ese campo
  }

  // Se ejecuta al presionar "Guardar canción"
  function manejarEnvio(e) {
    e.preventDefault() // evita que la página se recargue

    const nuevosErrores = validar(formulario)
    setErrores(nuevosErrores)

    // Si hay al menos un error, NO se envía
    if (Object.keys(nuevosErrores).length > 0) return

    // Buscamos el álbum elegido para tomar su año y portada
    const album = ALBUMS.find((a) => a.title === formulario.album)

    onAdd({
      id: Date.now().toString(), // id único basado en la hora
      titulo: formulario.titulo.trim(),
      album: album.title,
      anio: album.year,
      duracion: formulario.duracion.trim(),
      portada: album.cover,
    })

    setExito(`"${formulario.titulo.trim()}" se agregó a tu biblioteca.`)
    setFormulario(formularioVacio) // limpia el formulario
  }

  // Clases del input: borde rojo si ese campo tiene error
  const claseInput = (campo) =>
    `w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm focus:outline-none ${
      errores[campo] ? 'border-red-500' : 'border-zinc-700 focus:border-amber-500'
    }`

  return (
    <section className="max-w-xl mx-auto px-4 py-12">
      <SectionTitle
        etiqueta="Formulario"
        titulo="Agregar canción"
        descripcion="Todos los campos son obligatorios."
      />

      {exito && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-600/60 text-emerald-300 text-sm">
          ✓ {exito} <Link to="/biblioteca" className="underline font-semibold">Ver biblioteca</Link>
        </div>
      )}

      {/* noValidate: desactiva las validaciones del navegador para usar las nuestras */}
      <form onSubmit={manejarEnvio} noValidate className="glass-panel rounded-2xl p-6 space-y-5">
        <div>
          <label htmlFor="titulo" className="block text-sm font-semibold mb-1">Título de la canción</label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            value={formulario.titulo}
            onChange={manejarCambio}
            placeholder="Ej. One"
            className={claseInput('titulo')}
          />
          {errores.titulo && <p className="mt-1 text-xs text-red-400">{errores.titulo}</p>}
        </div>

        <div>
          <label htmlFor="album" className="block text-sm font-semibold mb-1">Álbum</label>
          <select
            id="album"
            name="album"
            value={formulario.album}
            onChange={manejarCambio}
            className={claseInput('album')}
          >
            <option value="">-- Selecciona un álbum --</option>
            {ALBUMS.map((a) => (
              <option key={a.id} value={a.title}>
                {a.title} ({a.year})
              </option>
            ))}
          </select>
          {errores.album && <p className="mt-1 text-xs text-red-400">{errores.album}</p>}
        </div>

        <div>
          <label htmlFor="duracion" className="block text-sm font-semibold mb-1">Duración</label>
          <input
            id="duracion"
            name="duracion"
            type="text"
            value={formulario.duracion}
            onChange={manejarCambio}
            placeholder="Ej. 4:36"
            className={claseInput('duracion')}
          />
          {errores.duracion && <p className="mt-1 text-xs text-red-400">{errores.duracion}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold cursor-pointer"
        >
          Guardar canción
        </button>
      </form>
    </section>
  )
}
