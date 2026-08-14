import { NextResponse } from "next/server";
import { db } from '@/db';
import { usersTable } from '@/db/schema'
import { eq } from "drizzle-orm";

interface Params {
    params: Promise<{
        id: string
    }>
}

export async function GET(request: Request, { params }: Params) {
    try {

        const { id } = await params
        const [player] = await db.select().from(usersTable).where(eq(usersTable.id, id))

        console.log("ID: ", id);

        if (!player) {
            return NextResponse.json({ error: 'Jugador no encontrado' }, { status: 404 });
        }

        console.log("JUGADOR: ", player);

        return NextResponse.json(player, { status: 200 });

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Error al obtener el jugador' }, { status: 500 });
    }
}


export async function PUT(request: Request, { params }: Params) {
    try {
        const { id } = await params;
        const data = await request.json();

        const [existingPlayer] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, id));

        if (!existingPlayer) {
            return NextResponse.json({ error: 'Jugador no encontrado' }, { status: 404 });
        }

        await db
            .update(usersTable)
            .set({
                name: data.name,
                age: data.age,
            })
            .where(eq(usersTable.id, id));

        const [updatedPlayer] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, id));

        return NextResponse.json(updatedPlayer, { status: 200 });

    } catch (error) {
        
        console.log(error);
        return NextResponse.json({ error: 'Error al actualizar el jugador' }, { status: 500 });
    }
}


export async function DELETE(request: Request, { params }: Params) {
    try {
        const { id } = await params;

        const result = await db.delete(usersTable).where(eq(usersTable.id, id));

        // result[0].affectedRows te dice cuántas filas se borraron
        if (result[0].affectedRows === 0) {
            return NextResponse.json({ error: 'Jugador no encontrado' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Jugador eliminado correctamente' }, { status: 200 });

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: 'Error al eliminar el jugador' }, { status: 500 });
    }
}