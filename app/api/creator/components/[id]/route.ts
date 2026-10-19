import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { draftSchema } from "@/lib/component_validation/validation";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ message: "Sign in" }, { status: 401 });

  const creator = await prisma.creator.findUnique({ where: { clerkId: userId } });
  if (!creator) return NextResponse.json({ message: "Not a creator" }, { status: 403 });

  const parsed = draftSchema.partial().safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Invalid data " + JSON.stringify(parsed.error.flatten().fieldErrors) },
      { status: 400 }
    );
  }

  // scoped by creatorId: other creators' products are never touched
  const result = await prisma.products.updateMany({
    where: { id, creatorId: creator.id },
    data: parsed.data,
  });
  if (result.count === 0) return NextResponse.json({ message: "Not found" }, { status: 404 });

  return NextResponse.json({ id });
}