import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { CreateComponent } from "@/Components/CreateComponent";

export default async function EditComponentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const creator = await prisma.creator.findUnique({ where: { clerkId: userId } });
  if (!creator) redirect("/wait");

  // id AND creatorId: a creator can only open their own product
  const product = await prisma.products.findFirst({
    where: { id, creatorId: creator.id },
  });
  if (!product) notFound();

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Complete your component</h1>
      <CreateComponent
        productId={product.id}
        defaults={{
          title: product.title,
          type: product.type ?? undefined,
          description: product.description ?? "",
          price: product.price,
          tags: product.tags.join(", "),
          image: product.image ?? "",
          fileUrl: product.fileUrl ?? "",
        }}
      />
    </div>
  );
}