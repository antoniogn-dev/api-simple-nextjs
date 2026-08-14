import { NextResponse } from "next/server";
import { db } from '@/db';
import { usersTable } from '@/db/schema'


export async function POST(request: Request) {

    try {

        const data = await request.json()
        const player_insert = await db.insert(usersTable).values({
            name: data.name,
            age: data.age
        })

        return NextResponse.json(player_insert, { status: 201 })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Error al crear el jugador' }, { status: 500 });
    }

}


export async function GET() {
    try {
        const allPlayers = await db.select().from(usersTable);
        return NextResponse.json(allPlayers, { status: 200 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Error al obtener los jugadores' }, { status: 500 });
    }
}
