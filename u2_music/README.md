# U2_music 🎵

App web tipo Spotify (versión sencilla) hecha con **React + Vite + React Router + Tailwind CSS**,
construida a partir del proyecto `landing-page-tailwindcss` (datos y estilos de U2).

## Cómo cumple cada requisito

| Requisito | Dónde está |
|---|---|
| ReactJS (con Vite) | `src/main.jsx`, `src/App.jsx` |
| Componentes reutilizables | `SongCard`, `AlbumCard`, `SectionTitle`, `Cover` (en `src/components/`) |
| Rutas con react-router-dom | `/` Inicio, `/biblioteca` Biblioteca, `/agregar` Agregar canción, `*` 404 |
| Estado con `useState` | `canciones` y `cancionActual` (App), `busqueda` (Library), `formulario`/`errores`/`exito` (AddSong), `menuAbierto` (Navbar), `reproduciendo`/`segundos` (PlayerBar) |
| `useEffect` | Guardar canciones en `localStorage` (App), buscar la vista previa en iTunes y dar play/pausa al audio (PlayerBar), ocultar mensaje de éxito (AddSong) |
| Formulario con validaciones | `src/pages/AddSong.jsx` — no deja enviar campos vacíos y valida el formato de duración `m:ss` |
| Responsive | Clases de Tailwind `sm:`, `md:`, `lg:` + menú hamburguesa en celular |

## Estructura

```
src/
├── main.jsx              → monta la app y activa BrowserRouter
├── App.jsx               → estado principal + rutas
├── index.css             → Tailwind + estilos del proyecto base
├── data/
│   ├── u2Data.js         → datos del proyecto base (álbumes de U2)
│   └── cancionesIniciales.js → lista inicial de canciones
├── services/
│   └── itunes.js         → busca la vista previa (30 s) en la API gratis de iTunes
├── components/
│   ├── Navbar.jsx  Footer.jsx  PlayerBar.jsx
│   ├── SongCard.jsx  AlbumCard.jsx  SectionTitle.jsx  Cover.jsx
└── pages/
    ├── Home.jsx  Library.jsx  AddSong.jsx  NotFound.jsx
```



