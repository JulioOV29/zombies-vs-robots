import prisma from '@/lib/prisma'
import Link from 'next/link'
import BotonBatalla from './BotonBatalla'

// SSR: traemos los personajes desde el servidor antes de mostrar la pagina
export default async function BatallaPage() {

    // consultamos zombies y robots por separado usando prisma ORM
    const zombies = await prisma.character.findMany({
        where: { type: 'zombie' }
    })
    const robots = await prisma.character.findMany({
        where: { type: 'robot' }
    })

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">

            <header className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
                <h1 className="text-xl font-black text-red-500 uppercase">Battle Command</h1>
                <nav className="flex gap-6 text-sm text-slate-400">
                    <Link href="/" className="hover:text-white">Inicio</Link>
                    <Link href="/personajes" className="hover:text-white">Personajes</Link>
                    <Link href="/batalla" className="text-white">Batalla</Link>
                    <Link href="/historial" className="hover:text-white">Historial</Link>
                </nav>
            </header>

            <div className="max-w-5xl mx-auto px-6 py-8">
                <h2 className="text-3xl font-black text-white uppercase mb-2">Arena</h2>
                <p className="text-slate-500 mb-8">Selecciona los combatientes y ejecuta la batalla</p>

                {/* validamos que haya al menos un zombie y un robot */}
                {zombies.length === 0 || robots.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-slate-500 mb-4">
                            Necesitas al menos un zombie y un robot para batallar
                        </p>
                        <Link href="/personajes"
                            className="bg-red-600 hover:bg-red-700 px-6 py-3 text-sm uppercase font-bold">
                            Crear Personajes
                        </Link>
                    </div>
                ) : (
                    // le pasamos los personajes al componente cliente
                    <BotonBatalla zombies={zombies} robots={robots} />
                )}
            </div>

        </main>
    )
}