import Link from 'next/link'

// pagina principal, se renderiza en el servidor (SSR)
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">

      <header className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
        <h1 className="text-xl font-black text-red-500 uppercase">Battle Command</h1>
        <nav className="flex gap-6 text-sm text-slate-400">
          <Link href="/personajes" className="hover:text-white">Personajes</Link>
          <Link href="/batalla" className="hover:text-white">Batalla</Link>
          <Link href="/historial" className="hover:text-white">Historial</Link>
        </nav>
      </header>

      <div className="flex flex-col items-center justify-center min-h-[85vh] gap-8">
        <div className="text-center">
          <h2 className="text-6xl font-black uppercase text-white mb-2">
            Zombies vs Robots
          </h2>
          <p className="text-slate-500">Simulador de batallas — Sector 07</p>
        </div>

        {/* navegacion a las 3 secciones principales del taller */}
        <div className="flex flex-col gap-3 w-60">
          <Link href="/personajes"
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-6 py-4 text-center uppercase font-bold text-sm">
            🧟 Personajes
          </Link>
          <Link href="/batalla"
            className="bg-red-600 hover:bg-red-700 px-6 py-4 text-center uppercase font-bold text-sm">
            ⚔️ Batalla
          </Link>
          <Link href="/historial"
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-6 py-4 text-center uppercase font-bold text-sm">
            📜 Historial
          </Link>
        </div>
      </div>

    </main>
  )
}