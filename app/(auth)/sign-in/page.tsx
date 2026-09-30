"use client"
import { Card,CardHeader,CardContent,CardDescription,CardFooter,CardTitle } from "@/Components/ui/card"
import { Label } from "@/Components/ui/label"
import { Input } from "@/Components/ui/input"
import { Button } from "@/Components/ui/button"
import { useSignIn, useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { easeInOut, motion } from "motion/react"
import * as z from "zod"
import { toast } from "sonner"
import { useEffect } from "react"



export default function SignIn(){
    const {signIn} = useSignIn()
    const {isSignedIn,isLoaded} = useUser()
    const router = useRouter()
    const signInSchema = z.object({
        emailAddress:z.email("enter valid email_address"),
        password:z
        .string()
        .min(8, "Minimum 8 characters")
      .max(100)
      .regex(
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/,
        "enter correct password",
      ),
    })
    useEffect(()=>{
         
        
        if(isLoaded && isSignedIn){
            router.replace("/dashboard")
           
        }
       
    })

    const handleSubmit = async (e:React.SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault()
        try {
            const formdata = new FormData(e.currentTarget);
            const result = signInSchema.safeParse({
                emailAddress : formdata.get("emailAddress") as string,
                password:formdata.get("password") as string
            })
            if(!result.success){
                 const err = result.error.issues[0].message
                 console.log(err);
                 
                    toast.error(err)
                      return}

                      const{emailAddress,password} = result.data
            const{error} =    await signIn.password({
                    emailAddress,
                    password
                })    
            if(error){
                 console.log("Clerk error:", error);
                 
            }
             
            if(signIn.status==="complete"){
               await signIn.finalize({
                navigate:()=>router.replace("/dashboard")
               })

            }
           
           
           
        } catch (error) {
            console.log("sign-in failed",error);
            
        }


    }
    return(
        <motion.div 
        initial={{opacity:0,y:-20}}
     animate={{opacity:1,y:0}}
     transition={{ease:easeInOut, duration:0.3}}
        className="flex flex-col p-6 items-center justify-center">{
          !isSignedIn && (  
            <form onSubmit={handleSubmit}>
           
    <Card className="rounded-xl  px-20 mt-10 py-15 ">
      <CardHeader className="p-6 pb-3">
        <CardTitle className="font-heading text-2xl">Sign in</CardTitle>
        <CardDescription>Enter your credentials to access your account.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 p-6 pt-0 flex flex-col gap-4 w-full mr-30">
        <div className="flex flex-col w-full gap-2">
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" name="emailAddress"
          type="email" placeholder="you@example.com" className="rounded-lg pb-2"/>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <Button
              type="button"
              variant="link"
              className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline cursor-pointer"
            >
              Forgot?
            </Button>
          </div>
          <Input id="login-password" name="password"  type="password" placeholder="••••••••" />
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0 mx-auto">
        <Button type = "submit" className="w-full transition-transform active:scale-[0.96] p-6 px-10 rounded-2xl cursor-pointer">Sign in</Button>
      </CardFooter>
    </Card></form>)}
          </motion.div>
    )
}