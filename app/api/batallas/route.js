import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// Funcion que simula la batalla entre dos personajes
function simularBatalla(p1, p2) {
    // Copiamos la vida para no modificar el original
    let vida1 = p1.health
    let vida2 = p2.health
    let turnos = 0

    // La batalla sigue hasta que alguien llegue a 0 de vida
    while (vida1 > 0 && vida2 > 0) {
        turnos++

        // El que tiene mas velocidad ataca primero
        if (p1.speed >= p2.speed) {
            // p1 ataca a p2
            // formula del taller: daño = ataque - (defensa * 0.5)
            let danio = p1.attack - (p2.defense * 0.5)
            // minimo 1 de daño para que la batalla no sea infinita
            vida2 -= danio > 0 ? danio : 1

            // si p2 sigue vivo entonces contraataca
            if (vida2 > 0) {
                let danio2 = p2.attack - (p1.defense * 0.5)
                vida1 -= danio2 > 0 ? danio2 : 1
            }

        } else {
            // p2 ataca primero porque tiene mas velocidad
            let danio = p2.attack - (p1.defense * 0.5)
            vida1 -= danio > 0 ? danio : 1

            if (vida1 > 0) {
                let danio2 = p1.attack - (p2.defense * 0.5)
                vida2 -= danio2 > 0 ? danio2 : 1
            }
        }
    }

    // Retornamos quien gano y cuantos turnos duro
    return {
        ganadorId: vida1 > 0 ? p1.id : p2.id,
        turnos: turnos
    }
}

// GET - trae el historial de todas las batallas
export async function GET() {
    const batallas = await prisma.battle.findMany({
        // include trae los datos completos de cada personaje
        include: {
            character1: true,
            character2: true,
            winner: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

    return NextResponse.json(batallas)
}

// POST - ejecuta una batalla entre dos personajes
export async function POST(request) {
    const datos = await request.json()

    // Buscamos los dos personajes en la base de datos
    const p1 = await prisma.character.findUnique({
        where: { id: datos.character1Id }
    })

    const p2 = await prisma.character.findUnique({
        where: { id: datos.character2Id }
    })

    // Simulamos la batalla
    const resultado = simularBatalla(p1, p2)

    // Guardamos el resultado en la base de datos
    const batalla = await prisma.battle.create({
        data: {
            character1Id: p1.id,
            character2Id: p2.id,
            winnerId: resultado.ganadorId,
            turns: resultado.turnos
        },
        include: {
            character1: true,
            character2: true,
            winner: true
        }
    })

    return NextResponse.json(batalla)
}
