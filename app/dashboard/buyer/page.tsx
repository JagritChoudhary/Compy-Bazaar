import prisma from "@/lib/db";
import BuyButton from "@/Components/buyer/buy-button";
import Image from "next/image";

export default async function BuyerDashboard() {
  const products = await prisma.products.findMany({
    where: { status: "PUBLISHED" },
    select: {
      id: true, title: true, description: true, price: true, image: true,
      creator: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div key={p.id} className="border rounded-lg p-4 space-y-2">
          {p.image && <Image src={p.image} alt={p.title}
          width={800}
          height={450} className="rounded aspect-video object-cover w-full" />}
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-gray-500">by {p.creator.name ?? "unknown"}</p>
          <p className="font-medium">{p.price === 0 ? "Free" : `₹${(p.price / 100).toFixed(2)}`}</p>
          <BuyButton productId={p.id} />
        </div>
      ))}
    </div>
  );
}