'use client'
import { useState } from 'react'

// este componente es del cliente porque maneja eventos del usuario
// la pagina padre (page.js) es SSR y le pasa los personajes como props
export default function BotonBatalla({ zombies, robots }) {
    const [resultado, setResultado] = useState(null)
    const [cargando, setCargando] = useState(false)
    const [p1, setP1] = useState(zombies[0]?.id)
    const [p2, setP2] = useState(robots[0]?.id)

    const zombieSeleccionado = zombies.find(z => z.id === parseInt(p1)) || zombies[0]
    const robotSeleccionado = robots.find(r => r.id === parseInt(p2)) || robots[0]

    async function batallar() {
        setCargando(true)

        // llamamos a la API para ejecutar la batalla y guardarla en la BD
        const res = await fetch('/api/batallas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                character1Id: parseInt(p1),
                character2Id: parseInt(p2)
            })
        })

        // la API nos devuelve el resultado con el ganador
        const batalla = await res.json()
        setResultado(batalla)
        setCargando(false)
    }

    return (
        <div className="flex flex-col gap-6">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

                {/* selector de zombie - requerimiento: seleccionar personajes */}
                <div className="md:col-span-5 bg-slate-900 border border-slate-700 border-l-4 border-l-green-500 p-5">
                    <h3 className="text-green-400 font-bold uppercase text-sm mb-3">🧟 Zombie</h3>
                    <select onChange={e => setP1(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none mb-4">
                        {zombies.map(z => (
                            <option key={z.id} value={z.id}>{z.name}</option>
                        ))}
                    </select>
                    <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">HP</p>
                            <p className="font-bold text-green-400">{zombieSeleccionado?.health}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">ATK</p>
                            <p className="font-bold">{zombieSeleccionado?.attack}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">DEF</p>
                            <p className="font-bold">{zombieSeleccionado?.defense}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">SPD</p>
                            <p className="font-bold">{zombieSeleccionado?.speed}</p>
                        </div>
                    </div>
                </div>

                {/* boton central para ejecutar la batalla */}
                <div className="md:col-span-2 flex flex-col items-center gap-4">
                    <span className="text-red-500 font-black text-2xl">VS</span>
                    <button onClick={batallar} disabled={cargando}
                        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black px-5 py-4 rounded-full text-sm uppercase transition-colors">
                        {cargando ? '...' : '⚔️'}
                    </button>
                </div>

                {/* selector de robot - requerimiento: seleccionar personajes */}
                <div className="md:col-span-5 bg-slate-900 border border-slate-700 border-l-4 border-l-blue-500 p-5">
                    <h3 className="text-blue-400 font-bold uppercase text-sm mb-3">🤖 Robot</h3>
                    <select onChange={e => setP2(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none mb-4">
                        {robots.map(r => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                        ))}
                    </select>
                    <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">HP</p>
                            <p className="font-bold text-blue-400">{robotSeleccionado?.health}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">ATK</p>
                            <p className="font-bold">{robotSeleccionado?.attack}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">DEF</p>
                            <p className="font-bold">{robotSeleccionado?.defense}</p>
                        </div>
                        <div className="bg-slate-800 p-2">
                            <p className="text-xs text-slate-500">SPD</p>
                            <p className="font-bold">{robotSeleccionado?.speed}</p>
                        </div>
                    </div>
                </div>

            </div>

            {/* resultado de la batalla - requerimiento: mostrar ganador */}
            {resultado && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-slate-900 border-2 border-red-500 p-6 text-center">
                        <p className="text-slate-500 text-xs uppercase mb-2">Ganador</p>
                        <p className={`text-3xl font-black ${resultado.winner.type === 'zombie' ? 'text-green-400' : 'text-blue-400'}`}>
                            {resultado.winner.type === 'zombie' ? '🧟' : '🤖'} {resultado.winner.name}
                        </p>
                    </div>
                    <div className="bg-slate-900 border border-slate-700 p-6 flex justify-between items-center">
                        <p className="text-slate-500 uppercase text-sm">Turnos totales</p>
                        <p className="text-5xl font-black text-red-500">{resultado.turns}</p>
                    </div>
                </div>
            )}

        </div>
    )
}