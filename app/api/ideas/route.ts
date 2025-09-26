import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const ideas = await prisma.idea.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(ideas);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, tags, status } = body;

  const idea = await prisma.idea.create({
    data: { title, description, tags, status },
  });

  return NextResponse.json(idea, { status: 201 });
}
