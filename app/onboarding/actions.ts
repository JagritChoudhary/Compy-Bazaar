
"use server";

import { z } from "zod";

const onboardingSchema = z.object({
  Bio: z.string().min(1).max(100),
  Github_Link: z.url(),
  Twitter_Link: z.union([z.url(), z.literal("")]).optional(),
  Avatar: z.url(),
});

export async function saveOnboarding(formData: unknown) {
  const result = onboardingSchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      error: "Invalid form data",
    };
  }

  const data = result.data;

  // TODO: Verify the signed-in user with Clerk.
  // TODO: Save data to your database using Prisma.

  console.log(data);

  return { success: true };
}
