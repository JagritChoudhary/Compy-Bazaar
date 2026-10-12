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
import Link from "next/link"



export default function SignIn(){
    const {signIn,errors,fetchStatus} = useSignIn()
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
       
    },[isSignedIn,isLoaded,router])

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
                 toast.error(`${error.message}Account doesnt exist`)
                 
            }
            
             
            if(signIn.status==="complete"){
               await signIn.finalize({
                navigate:()=>router.replace("/dashboard")
               })

            }
           if(signIn.status==="needs_client_trust"){
            const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === 'email_code',
      )

      if (emailCodeFactor) {
        await signIn.mfa.sendEmailCode()
      }
           }
           
           
        } catch (error) {
            console.log("sign-in failed",error);
            
        }


    }
      const handleVerify = async (formData: FormData) => {
    const code = formData.get('code') as string

    await signIn.mfa.verifyEmailCode({ code })

    if (signIn.status === 'complete') {
      await signIn.finalize({
        navigate:()=>{
          router.replace("/dashboard")
        }
      })}
    else {
      console.error('Sign-in attempt not complete:', signIn)
    }}
    return(
      signIn.status==="needs_client_trust"  ? (<motion.div
      initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ease: easeInOut, duration: 0.3 }}
                className="flex flex-col  py-10 px-30 justify-center items-center  border border-primary/20 mt-30 rounded-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Enter email verification code</h1>
        <form action={handleVerify}
         className="flex flex-col gap-3 pt-10 pb-4">
          <div className="flex gap-3 w-full justify-between items-center text-lg pr-10 p-3">
            <label htmlFor="code">Code</label>
            <input id="code" name="code" type="text" />
            {errors.fields.code && <p>{errors.fields.code.message}</p>}
          </div>
          <Button type="submit" disabled={fetchStatus === 'fetching'}
             className="p-5 mx-auto rounded-xl cursor-pointer"
             variant="default">
            Verify
          </Button>
        </form>
        <Button 
          className="rounded-xl cursor-pointer"onClick={() => signIn.mfa.sendEmailCode()}>I need a new code</Button>
        <Button onClick={() => signIn.reset()}>Start over</Button>
      </motion.div>):( <motion.div 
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
      <CardFooter className="flex flex-col items-center justify-center gap-2 ">
        <Button 
        type = "submit" className=" transition-transform active:scale-[0.96] p-6  rounded-2xl cursor-pointer text-lg">Sign in</Button>
        <p>new user?
          <Button variant="link"
        className="p-2 "><Link href={"/sign-up"}>Register</Link></Button>
        </p>
        
      </CardFooter>
    </Card></form>)}
          </motion.div>
    )

   )
      }