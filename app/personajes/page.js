import prisma from '@/lib/prisma'
import Link from 'next/link'
import FormPersonaje from './FormPersonaje'

// SSR: esta funcion es async y consulta la base de datos directo desde el servidor
// cuando el usuario abre la pagina, los personajes ya vienen listos
export default async function PersonajesPage({ searchParams }) {
    const params = await searchParams

    // filtro por tipo, si no hay filtro trae todos
    const tipo = params?.tipo || null

    // integracion con BD usando prisma ORM
    // filtramos por tipo si el usuario selecciono uno
    const personajes = await prisma.character.findMany({
        where: tipo ? { type: tipo } : {}
    })

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">

            <header className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
                <h1 className="text-xl font-black text-red-500 uppercase">Battle Command</h1>
                <nav className="flex gap-6 text-sm text-slate-400">
                    <Link href="/" className="hover:text-white">Inicio</Link>
                    <Link href="/personajes" className="text-white">Personajes</Link>
                    <Link href="/batalla" className="hover:text-white">Batalla</Link>
                    <Link href="/historial" className="hover:text-white">Historial</Link>
                </nav>
            </header>

            <div className="max-w-6xl mx-auto px-6 py-8">
                <h2 className="text-3xl font-black text-white uppercase mb-2">Personajes</h2>
                <p className="text-slate-500 mb-8">Crea y gestiona tus zombies y robots</p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* formulario para crear personajes - requerimiento funcional del taller */}
                    <section className="lg:col-span-4 bg-slate-900 border border-slate-700 p-6">
                        <h3 className="text-lg font-bold mb-4">Crear Personaje</h3>
                        <FormPersonaje />
                    </section>

                    <section className="lg:col-span-8">

                        {/* filtros por tipo - requerimiento: filtrar por tipo */}
                        <div className="flex gap-3 mb-6">
                            <Link href="/personajes"
                                className={`px-4 py-2 text-xs font-bold uppercase border
                                    ${!tipo ? 'bg-white text-black border-white' : 'border-slate-600 text-slate-400 hover:text-white'}`}>
                                Todos
                            </Link>
                            <Link href="/personajes?tipo=zombie"
                                className={`px-4 py-2 text-xs font-bold uppercase border
                                    ${tipo === 'zombie' ? 'bg-green-500 text-white border-green-500' : 'border-green-500/40 text-green-400 hover:bg-green-500/10'}`}>
                                🧟 Zombies
                            </Link>
                            <Link href="/personajes?tipo=robot"
                                className={`px-4 py-2 text-xs font-bold uppercase border
                                    ${tipo === 'robot' ? 'bg-blue-500 text-white border-blue-500' : 'border-blue-500/40 text-blue-400 hover:bg-blue-500/10'}`}>
                                🤖 Robots
                            </Link>
                        </div>

                        {/* listado de personajes - requerimiento: listar personajes */}
                        {personajes.length === 0 ? (
                            <p className="text-slate-500 py-8">No hay personajes aún</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {personajes.map(p => (
                                    <div key={p.id}
                                        className={`bg-slate-900 border border-slate-700 p-4
                                            ${p.type === 'zombie' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-blue-500'}`}>

                                        <div className="flex justify-between items-center mb-3">
                                            <h3 className={`text-lg font-bold ${p.type === 'zombie' ? 'text-green-400' : 'text-blue-400'}`}>
                                                {p.name}
                                            </h3>
                                            <span className="text-xs text-slate-500 uppercase">
                                                {p.type === 'zombie' ? '🧟 Zombie' : '🤖 Robot'}
                                            </span>
                                        </div>

                                        {/* atributos del personaje segun el modelo de datos del taller */}
                                        <div className="grid grid-cols-4 gap-2 text-center">
                                            <div className="bg-slate-800 p-2">
                                                <p className="text-xs text-slate-500">HP</p>
                                                <p className="font-bold">{p.health}</p>
                                            </div>
                                            <div className="bg-slate-800 p-2">
                                                <p className="text-xs text-slate-500">ATK</p>
                                                <p className="font-bold">{p.attack}</p>
                                            </div>
                                            <div className="bg-slate-800 p-2">
                                                <p className="text-xs text-slate-500">DEF</p>
                                                <p className="font-bold">{p.defense}</p>
                                            </div>
                                            <div className="bg-slate-800 p-2">
                                                <p className="text-xs text-slate-500">SPD</p>
                                                <p className="font-bold">{p.speed}</p>
                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                </div>
            </div>
        </main>
    )
}