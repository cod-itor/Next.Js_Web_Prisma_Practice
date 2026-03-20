import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";


export async function GET(request, { params }) {
    const { id } = await params;
    const user = await prisma.user.findUnique({
        where: {
            id:+ id
        }
    });
    return NextResponse.json({
         status: 200,
         messages: "Founded the User",
         payload: user, 
    });
}