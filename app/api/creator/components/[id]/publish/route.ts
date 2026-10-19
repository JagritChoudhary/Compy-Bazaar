import { getCreator } from "@/lib/auth-helper";
import { publishSchema } from "@/lib/component_validation/validation";
import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const creator = await getCreator();
  if (!creator) {
    return NextResponse.json({ message: "Not allowed" }, { status: 403 });
  }

  const { id } = await params;
  const product = await prisma.products.findFirst({
    where: { id, creatorId: creator.id },
  });
  if (!product) return NextResponse.json({ message: "Not found" }, { status: 404 });

  if (product.status === "PUBLISHED") return NextResponse.json(product);

  const result = publishSchema.safeParse({
    title: product.title,
    type: product.type ?? undefined,
    description: product.description ?? undefined,
    price: product.price,
    tags: product.tags,
    image: product.image ?? undefined,
    fileUrl: product.fileUrl ?? undefined,
  });
  if (!result.success) {
    const fields = Object.keys(result.error.flatten().fieldErrors).join(", ");
    return NextResponse.json(
      { message: `Complete these before publishing: ${fields}` },
      { status: 400 }
    );
  }

  const updated = await prisma.products.update({
    where: { id },
    data: { status: "PUBLISHED" },
  });
  return NextResponse.json(updated);
}