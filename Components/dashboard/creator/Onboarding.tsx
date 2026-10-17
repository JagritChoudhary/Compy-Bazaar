"use client"
import {useForm} from "react-hook-form"
import z from "zod"
import{zodResolver} from "@hookform/resolvers/zod"
import { Input } from "@/Components/ui/input"
import { Label } from "@/Components/ui/label"
import { Button } from "@/Components/ui/button"
import { saveOnboarding } from "@/app/onboarding/actions"
import { motion } from "motion/react"
import { useState } from "react"
import { useRouter } from "next/navigation"

const OnBoardingForm = z.object({
    Bio:z.string()
    .min(1)
    .max(100,"Bio is too large"),
    Github_URL:z.url(),
    Twitter_URL: z.url().or(z.literal("")).optional(),
    Avatar:z.url()
})
type onBoardingValues = z.infer<typeof OnBoardingForm>  //this automatically became a defined type out of zod schema

export  const OnboardingDialogue = ()=>{
const{register,handleSubmit,formState:{errors}} = useForm<onBoardingValues>({
    resolver:zodResolver(OnBoardingForm)
})
const router = useRouter()
const[onBoarding,setOnboarding] = useState<boolean>(true) //onboarding required
async function onSubmit(data:onBoardingValues){
    const result = await saveOnboarding(data)
    if (!result.success) {
    console.error("Onboarding failed:", result.message);
    console.error("Validation errors:", result.errors);
    return; //stops execution
  }
    setOnboarding(false)
    router.refresh()
}
return(
    <motion.div className="bg bg-primary/30 flex p-6 justify-center items-center mx-20 mt-30 rounded-lg">
    {onBoarding && (<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center gap-4">
       <div> <Label>Bio</Label>
        <Input {...register("Bio")}></Input>
       {errors.Bio&&<p>{errors.Bio.message}</p>}</div>
       <div><Label>Github</Label>
       <Input {...register("Github_URL")}></Input>
       {errors.Github_URL&&<p>{errors.Github_URL.message}</p>}
       </div><div><Label>Twitter</Label>
       <Input {...register("Twitter_URL")}></Input>
       {errors.Twitter_URL&&<p>{errors.Twitter_URL.message}</p>}
       </div>
       <div><Label>Avatar url</Label>
      <Input {...register("Avatar")}></Input>
        {errors.Avatar && <p>{errors.Avatar.message}</p>}</div>
        <Button type="submit">continue</Button>
    </form>)}</motion.div>
)
} 