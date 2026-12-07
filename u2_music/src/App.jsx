// App.jsx: aquí vive el ESTADO PRINCIPAL y se definen las RUTAS.
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import PlayerBar from './components/PlayerBar.jsx'

import Home from './pages/Home.jsx'
import Library from './pages/Library.jsx'
import AddSong from './pages/AddSong.jsx'
import NotFound from './pages/NotFound.jsx'

import { cancionesIniciales } from './data/cancionesIniciales.js'

const CLAVE_STORAGE = 'u2_music_canciones'

export default function App() {
  // ESTADO 1: lista de canciones.
  // Si hay canciones guardadas en el navegador (localStorage) las usamos;
  // si no, empezamos con la lista inicial.
  const [canciones, setCanciones] = useState(() => {
    const guardadas = localStorage.getItem(CLAVE_STORAGE)
    return guardadas ? JSON.parse(guardadas) : cancionesIniciales
  })

  // ESTADO 2: canción que se está "reproduciendo" en la barra inferior.
  const [cancionActual, setCancionActual] = useState(null)

  // EFECTO: cada vez que cambia "canciones", la guardamos en localStorage.
  // Así, al recargar la página, las canciones agregadas no se pierden.
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(canciones))
  }, [canciones])

  // Agrega una canción nueva al inicio de la lista
  function agregarCancion(nueva) {
    setCanciones([nueva, ...canciones])
  }

  // Elimina una canción por su id
  function eliminarCancion(id) {
    setCanciones(canciones.filter((c) => c.id !== id))
    if (cancionActual?.id === id) setCancionActual(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar totalCanciones={canciones.length} />

      {/* pt-20 deja espacio para la Navbar fija */}
      <main className="flex-1 pt-20">
        <Routes>
          <Route
            path="/"
            element={<Home canciones={canciones} onPlay={setCancionActual} />}
          />
          <Route
            path="/biblioteca"
            element={
              <Library
                canciones={canciones}
                onPlay={setCancionActual}
                onDelete={eliminarCancion}
                cancionActual={cancionActual}
              />
            }
          />
          <Route path="/agregar" element={<AddSong onAdd={agregarCancion} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <PlayerBar cancion={cancionActual} onClose={() => setCancionActual(null)} />
    </div>
  )
}
