
"use server";

import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";


import { z } from "zod";

const onboardingSchema = z.object({
  Bio: z.string().min(1).max(100),
  Github_URL: z.url(),
 Twitter_URL: z.url().or(z.literal("")).optional(),
  Avatar: z.url(),
});
type onBoardingValues = z.infer<typeof onboardingSchema> 
export async function saveOnboarding(values: onBoardingValues) {
  const { userId } = await auth();

  if (!userId) {
    return {
      success: false,
      message: "Please sign in first",
    };
  }

  const result = onboardingSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Invalid form data",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const data = result.data;

  try {
    await prisma.creator.update({
      where: { clerkId: userId },
      data: {
        Bio: data.Bio,
        GithubUrl: data.Github_URL,
        TwitterUrl: data.Twitter_URL || null,
        avatar: data.Avatar,
        OnboardingComplete: true,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Onboarding error:", error);

    return {
      success: false,
      message: "Failed to save onboarding data.",
    };
  }
}