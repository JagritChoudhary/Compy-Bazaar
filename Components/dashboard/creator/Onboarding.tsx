"use client"
import {useForm} from "react-hook-form"
import z from "zod"
import{zodResolver} from "@hookform/resolvers/zod"
import { Input } from "@/Components/ui/input"
import { Label } from "@/Components/ui/label"
import { Button } from "@/Components/ui/button"
const OnBoardingForm = z.object({
    Bio:z.string()
    .min(1)
    .max(100,"Bio is too large")
    ,
    Github_URL:z.url(),
    Twitter_URL :z.url()
    .optional(),
    Avatar:z.url()
})
type onBoardingValues = z.infer<typeof OnBoardingForm>  //this automatically became a defined type out of zod schema

export  const OnboardingDialogue = ()=>{
const{register,handleSubmit,formState:{errors}} = useForm<onBoardingValues>({
    resolver:zodResolver(OnBoardingForm)
})
function onSubmit(data:onBoardingValues){
    console.log(data);
    
}
return(
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center">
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
       <input {...register("Avatar")} />
        {errors.Avatar && <p>{errors.Avatar.message}</p>}</div>
        <Button type="submit">continue</Button>
    </form>
)
} 