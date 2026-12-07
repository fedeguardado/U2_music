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

## Reproductor (API de iTunes)

Al darle ▶ a una canción, la app busca su vista previa de 30 segundos en la API gratuita
de iTunes (sin registro ni clave) y la reproduce dentro de la misma página con una etiqueta `<audio>`.

Para evitar el bloqueo CORS del navegador, la app llama a `/itunes/search?...` (una ruta del
propio sitio) y esa ruta reenvía la petición a `https://itunes.apple.com/search?...`:
- `pnpm dev` → proxy en `vite.config.js`
- Netlify → primera línea de `public/_redirects`
- Vercel → primera regla de `vercel.json`

## Correr en tu computadora

```bash
pnpm install
pnpm dev
```
Abre el enlace que aparece (normalmente http://localhost:5173).

## Publicar (Netlify o Vercel)

Ya incluye la configuración para que las rutas funcionen al recargar:
`public/_redirects` (Netlify) y `vercel.json` (Vercel).

**Opción A — Netlify (arrastrar y soltar, sin GitHub):**
1. `pnpm build` → se crea la carpeta `dist/`.
2. Entra a https://app.netlify.com/drop
3. Arrastra la carpeta `dist` → te da el enlace público.

**Opción B — Vercel con GitHub:**
1. Sube el proyecto a un repositorio de GitHub.
2. En https://vercel.com → *Add New → Project* → importa el repositorio.
3. Vercel detecta Vite solo. Install Command: `pnpm install`, Build: `pnpm build`, Output: `dist`.
4. *Deploy* → te da el enlace público.
