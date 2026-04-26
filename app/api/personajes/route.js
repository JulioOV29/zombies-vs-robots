import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET - trae todos los personajes, si se manda ?tipo= filtra por tipo
export async function GET(request) {
    const { searchParams } = new URL(request.url)
    const tipo = searchParams.get('tipo')

    // Si hay filtro de tipo lo usamos, sino traemos todos
    const personajes = await prisma.character.findMany({
        where: tipo ? { type: tipo } : {}
    })

    return NextResponse.json(personajes)
}

// POST - crea un personaje nuevo con los datos que llegan
export async function POST(request) {
    const datos = await request.json()

    // Guardamos el personaje en la base de datos
    const nuevoPersonaje = await prisma.character.create({
        data: {
            name: datos.name,
            type: datos.type,
            health: datos.health,
            attack: datos.attack,
            defense: datos.defense,
            speed: datos.speed
        }
    })

    return NextResponse.json(nuevoPersonaje)
}