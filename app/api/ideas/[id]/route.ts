import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const idea = await prisma.idea.findUnique({
    where: { id: parseInt(params.id) },
  });
  return NextResponse.json(idea);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const { title, description, tags, status } = body;

  const idea = await prisma.idea.update({
    where: { id: parseInt(params.id) },
    data: { title, description, tags, status },
  });

  return NextResponse.json(idea);
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await prisma.idea.delete({
    where: { id: parseInt(params.id) },
  });
  return NextResponse.json({ message: "Idea deleted" });
}
