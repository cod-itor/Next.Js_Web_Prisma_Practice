import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const name = searchParams.get("name");
//Here is how to access the endpoint 
// http://localhost:3000/api/users?id=1
// http://localhost:3000/api/users?name=Bron
    if (id) {
        const user = await prisma.user.findUnique({ where: { id:+ id } });
        return NextResponse.json({ message: "User found", payload: user });
    }


    if (name) {
        const users = await prisma.user.findMany({ where: { name: { contains: name, mode: 'insensitive' } } });
        return NextResponse.json({ message: "Users found", payload: users });
    }

    const allUsers = await prisma.user.findMany();
    return NextResponse.json({ message: "Successfully Get all the users", payload: allUsers });
}

export async function POST(req) {
  const { name, email } = await req.json();
  
  const data = await prisma.user.create({
    data: { name, email }
  });

  return NextResponse.json({
    status: 201,
    message: "Created successfully",
    payload: data
  });
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();

  const data = await prisma.user.update({
    where: { id: +id },
    data: body
  });

  return NextResponse.json({
    status: 200,
    message: "Updated successfully",
    payload: data
  });
}
export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    await prisma.user.delete({
        where: { id:+ id }
    });

    return NextResponse.json({ status:200, message: "Deleted" });
}