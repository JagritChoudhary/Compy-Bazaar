"use client";

import { useAuth, useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { NextResponse } from "next/server";
import React from "react";
import * as z from "zod";
import { easeInOut, motion } from "motion/react";

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  
  const BuyerSchema = z.object({
    name: z.string(),
    emailAddress: z.email("Enter valid email address"),
    password: z
      .string()
      .min(8, "Minimum 8 characters")
      .max(100)
      .regex(
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/,
        "Password must contain 8+ characters, one capital letter, one number, and one symbol",
      ),
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    try {
      const formdata = new FormData(e.currentTarget);
    const result = BuyerSchema.safeParse({
       emailAddress :formdata.get("emailAddress") as string,
      password :formdata.get("password") as string,
       name: formdata.get("username")
    })
    if(!result.success){
      console.log(result.error.issues);
      return
      
    }
    const{emailAddress,password} = result.data // takes shape from buyerSchema

      const { error } = await signUp.password({
        emailAddress :emailAddress,
        password,
      });
      if (error) {
        return NextResponse.json({ error: error }, { status: 500 });
      }

      if (!error) await signUp.verifications.sendEmailCode();
    } catch (error) {
      return NextResponse.json({ error: error }, { status: 500 });
    }
  };

//now verification redirection decorate url and page design and logic.
const handleVerify = async (e:React.SubmitEvent<HTMLFormElement>) =>{
  const formdata = new FormData(e.currentTarget) 
  const code = formdata.get("code") as string
  await signUp.verifications.verifyEmailCode({
    code
  })

  if(signUp.status==="complete"){
    await signUp.finalize({
      navigate:()=>{
        router.push("/dashboard")
      }
    })
  }

 else {
      console.error('Sign-up attempt not complete:', signUp)
    }


}

if(signUp.status ==="complete"||isSignedIn) {router.replace("/dashboard")} // when signed up and explicitly gone to /signup or any authenticated user is present

return(
  <div>
    {
      <motion.div className="flex flex-col w-full border border-primary/20"
      initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: easeInOut, duration: 0.3 }}>
          <h1>Sign-up</h1>

      </motion.div>
    }






    {signUp.missingFields.length===0 && signUp.unverifiedFields.includes("email_address") && signUp.status==="missing_requirements" && (
      <div></div>
    )
  
}
  </div>
)
 


}