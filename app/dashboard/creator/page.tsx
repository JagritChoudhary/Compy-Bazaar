import { OnboardingDialogue } from "@/Components/dashboard/creator/Onboarding";
import Link from "next/link";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export default async function CreatorDashboard() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("not authenticated");
  }
  const creator = await prisma.creator.findUnique({
    where: { clerkId: userId },
    select: {
      OnboardingComplete: true,
      name:true
    },
  });
  if(!creator){
    redirect("/sign-in")
  }
  return (
  <div className="p-6 space-y-6">
    {!creator.OnboardingComplete && (
      <OnboardingDialogue
      />
    )}

    <div>
      <h1 className="text-2xl font-semibold">Creator dashboard</h1>
      <p className="text-gray-500">Welcome{creator.name ? `, ${creator.name}` : ""}</p>
    </div>

    <div className="flex gap-3">
      <Link
        href="/dashboard/creator/components/new"
        className="rounded bg-black text-white px-4 py-2"
      >
        + Create component
      </Link>
      <Link
        href="/dashboard/creator/components"
        className="rounded border px-4 py-2"
      >
        My components
      </Link>
    </div>
  </div>
);
}
