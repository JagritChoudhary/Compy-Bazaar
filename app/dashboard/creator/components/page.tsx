import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import PublishButton from "@/Components/creator/publish-button";

export default async function CreatorComponentsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const creator = await prisma.creator.findUnique({ where: { clerkId: userId } });
  if (!creator) redirect("/wait");

  const products = await prisma.products.findMany({
    where: { creatorId: creator.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My components</h1>
        <Link href="/dashboard/creator/components/new" className="rounded bg-black text-white px-4 py-2">
          + Create component
        </Link>
      </div>

      {products.length === 0 && <p className="text-gray-500">Nothing yet.</p>}

      {products.map((p) => {
        const missing = [
          !p.type && "type",
          !p.description && "description",
          !p.image && "image",
          !p.fileUrl && "file",
        ].filter(Boolean) as string[];

        return (
          <div key={p.id} className="flex items-center justify-between border rounded p-3">
            <div>
              <p className="font-medium">{p.title}</p>
              <p className="text-sm text-gray-500">
                {p.status} · {p.price === 0 ? "Free" : `₹${(p.price / 100).toFixed(2)}`}
              </p>
              {p.status === "DRAFT" && missing.length > 0 && (
                <p className="text-xs text-red-500">Missing: {missing.join(", ")}</p>
              )}
            </div>

            {p.status === "DRAFT" && (
              missing.length === 0
                ? <PublishButton id={p.id} />
                : <Link href={`/dashboard/creator/components/${p.id}/edit`} className="text-sm underline">
                    Complete draft
                  </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}