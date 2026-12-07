// SectionTitle (reutilizable): título de sección con etiqueta pequeña arriba.
export default function SectionTitle({ etiqueta, titulo, descripcion }) {
  return (
    <div className="mb-8">
      <span className="text-xs font-bold uppercase tracking-widest text-red-500">{etiqueta}</span>
      <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">{titulo}</h2>
      {descripcion && <p className="mt-2 text-zinc-400 text-sm sm:text-base">{descripcion}</p>}
    </div>
  )
}
