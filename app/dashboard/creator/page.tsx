import { OnboardingDialogue } from "@/Components/dashboard/creator/Onboarding";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
export default async function CreatorDashboard() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("not authenticated");
  }
  const creator = await prisma.creator.findUnique({
    where: { clerkId: userId },
    select: {
      OnboardingComplete: true,
    },
  });
  return <div>{!creator || !creator.OnboardingComplete &&(
    <OnboardingDialogue></OnboardingDialogue>
    
  )}</div>;
}
