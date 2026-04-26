'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function FormPersonaje() {
    const router = useRouter()
    const [cargando, setCargando] = useState(false)

    async function crearPersonaje(e) {
        e.preventDefault()
        setCargando(true)

        const form = e.target
        const datos = {
            name: form.name.value,
            type: form.type.value,
            health: parseInt(form.health.value),
            attack: parseInt(form.attack.value),
            defense: parseInt(form.defense.value),
            speed: parseInt(form.speed.value)
        }

        await fetch('/api/personajes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        })

        form.reset()
        setCargando(false)
        router.refresh()
    }

    return (
        <form onSubmit={crearPersonaje} className="flex flex-col gap-4">
            <div>
                <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Nombre</label>
                <input type="text" name="name" placeholder="Ej: Zombie Alpha"
                    className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500"
                    required />
            </div>

            <div>
                <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Tipo</label>
                <select name="type"
                    className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500">
                    <option value="zombie">🧟 Zombie</option>
                    <option value="robot">🤖 Robot</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Vida</label>
                    <input type="number" name="health" defaultValue={100}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500"
                        required />
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Ataque</label>
                    <input type="number" name="attack" defaultValue={25}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500"
                        required />
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Defensa</label>
                    <input type="number" name="defense" defaultValue={15}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500"
                        required />
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Velocidad</label>
                    <input type="number" name="speed" defaultValue={10}
                        className="w-full bg-slate-800 border border-slate-600 text-white px-3 py-2 outline-none focus:border-red-500"
                        required />
                </div>
            </div>

            <button type="submit" disabled={cargando}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 uppercase text-sm transition-colors mt-2">
                {cargando ? 'Creando...' : 'Crear Personaje'}
            </button>
        </form>
    )
}