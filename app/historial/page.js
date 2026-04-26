import prisma from '@/lib/prisma'
import Link from 'next/link'

// SSR: el historial se carga desde el servidor antes de mostrar la pagina
export default async function HistorialPage() {

    // traemos todas las batallas con los datos de los personajes
    // include nos trae los datos completos de cada personaje relacionado
    const batallas = await prisma.battle.findMany({
        include: {
            character1: true,
            character2: true,
            winner: true
        },
        // ordenamos de mas reciente a mas antigua
        orderBy: { createdAt: 'desc' }
    })

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">

            <header className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
                <h1 className="text-xl font-black text-red-500 uppercase">Battle Command</h1>
                <nav className="flex gap-6 text-sm text-slate-400">
                    <Link href="/" className="hover:text-white">Inicio</Link>
                    <Link href="/personajes" className="hover:text-white">Personajes</Link>
                    <Link href="/batalla" className="hover:text-white">Batalla</Link>
                    <Link href="/historial" className="text-white">Historial</Link>
                </nav>
            </header>

            <div className="max-w-4xl mx-auto px-6 py-8">
                <h2 className="text-3xl font-black text-white uppercase mb-2">Historial</h2>
                <p className="text-slate-500 mb-8">Registro de todas las batallas</p>

                {batallas.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-slate-500 mb-4">No hay batallas registradas</p>
                        <Link href="/batalla"
                            className="bg-red-600 hover:bg-red-700 px-6 py-3 text-sm uppercase font-bold">
                            ⚔️ Iniciar Batalla
                        </Link>
                    </div>
                ) : (
                    // listado de batallas - requerimiento: mostrar historial
                    <div className="flex flex-col gap-3">
                        {batallas.map(batalla => (
                            <div key={batalla.id}
                                className={`bg-slate-900 border border-slate-700 p-4 flex items-center justify-between
                                    ${batalla.winner.type === 'zombie' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-blue-500'}`}>

                                {/* personajes que participaron en la batalla */}
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-green-400 font-bold">🧟 {batalla.character1.name}</span>
                                        <span className="text-slate-600 text-xs">VS</span>
                                        <span className="text-blue-400 font-bold">🤖 {batalla.character2.name}</span>
                                    </div>
                                    <p className="text-slate-600 text-xs">
                                        {new Date(batalla.createdAt).toLocaleString()}
                                    </p>
                                </div>

                                {/* resultado de la batalla */}
                                <div className="flex items-center gap-6 text-right">
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase">Turnos</p>
                                        <p className="text-xl font-black">{batalla.turns}</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase">Ganador</p>
                                        <span className={`text-xs font-bold px-2 py-1
                                            ${batalla.winner.type === 'zombie'
                                                ? 'bg-green-500/10 text-green-400 border border-green-500/40'
                                                : 'bg-blue-500/10 text-blue-400 border border-blue-500/40'}`}>
                                            {batalla.winner.name}
                                        </span>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                )}
            </div>

        </main>
    )
}