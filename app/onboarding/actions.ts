
"use server";

import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";


import { z } from "zod";

const onboardingSchema = z.object({
  Bio: z.string().min(1).max(100),
  Github_URL: z.url(),
  Twitter_URL: z.url().optional(),
  Avatar: z.url(),
});
type onBoardingValues = z.infer<typeof onboardingSchema> 
export async function saveOnboarding(values:onBoardingValues){
  //e.preventDefault() to prevent default behaviour of browser reloading. and not required in server action
  const{userId}= await auth()

  if(!userId){return {message:"please sign-in first"}}
  const result = onboardingSchema.safeParse(values)
  if (!result.success) {
    return {
      success: false,
      error: "Invalid form data",
    };
  }

  const data = result.data;
  console.log(data);
  

  try {
    await prisma.creator.update({
    where: { clerkId: userId },
    data: {
      Bio:data.Bio,
      GithubUrl:data.Github_URL,
      TwitterUrl:data.Twitter_URL,
      avatar:data.Avatar,
      OnboardingComplete :true
    }
  })
   return { success: true };
  } catch (error) {
    console.log("OnBoarding error" ,error);
    return {
      success: false,
      error: "Failed to save onboarding data.",
    };
    
  }



 
}
