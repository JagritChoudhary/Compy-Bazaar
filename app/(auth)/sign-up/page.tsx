"use client";

import { useAuth, useSignUp } from "@clerk/nextjs";
import { easeInOut, motion } from "motion/react";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "../../../Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../Components/ui/card";
import { Input } from "../../../Components/ui/input";
import { Label } from "../../../Components/ui/label";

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
    e.preventDefault();
    try {
      const formdata = new FormData(e.currentTarget);
      const result = BuyerSchema.safeParse({
        emailAddress: formdata.get("emailAddress") as string,
        password: formdata.get("password") as string,
        name: formdata.get("username"),
      });
      if (!result.success) {
        const err = result.error.issues[0].message;
        toast.error(err);
        return;
      }
      const { emailAddress, password, name } = result.data; // takes shape from buyerSchema

      const { error } = await signUp.password({
        emailAddress: emailAddress,
        password,
        username: name,
      });

      if (error) {
        console.log("Clerk error:", error);
        return;
      }
      await signUp.verifications.sendEmailCode();
      console.log("Verification code sent");
    } catch (error) {
      console.log("Signup failed", error);
    }
  };

  //now verification redirection decorate url and page design and logic.
  const handleVerify = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const code = formdata.get("code") as string;
    await signUp.verifications.verifyEmailCode({
      code,
    });

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: () => {
          router.push("/dashboard");
        },
      });
    } else {
      console.error("Sign-up attempt not complete:", signUp);
    }
  };

  useEffect(() => {
    if (signUp.status === "complete" || isSignedIn) {
      router.replace("/dashboard");
    } // when signed up and explicitly gone to /signup or any authenticated user is present
  }, [signUp.status, isSignedIn, router]);

  return (
    <div className="flex flex-col w-full mx-auto p-4 justify-center items-center">
      {signUp.missingFields.length === 0 &&
      signUp.unverifiedFields.includes("email_address") &&
      signUp.status === "missing_requirements" ? ( // only render signup until unverified feild is email thats it
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: easeInOut, duration: 0.3 }}
          className="flex flex-col  py-10 px-30 justify-center items-center  border border-primary/20 mt-30 rounded-2xl"
        >
          <h1 className="text-3xl font-semibold tracking-tight">
            Verify your account
          </h1>
          <form
            onSubmit={handleVerify}
            className="flex flex-col gap-3 pt-10 pb-4"
          >
            <div className="flex gap-3 w-full justify-between items-center text-lg pr-10 p-3">
              Code
              <Input
                id="code"
                name="code"
                type="text"
                className="py-4 rounded-lg "
              />
            </div>
            {errors.fields.code && <p>{errors.fields.code.message}</p>}
            <Button
              type="submit"
              className="p-5 mx-auto rounded-xl cursor-pointer"
              disabled={fetchStatus === "fetching"}
              variant="default"
            >
              Verify
            </Button>
          </form>
          <Button
            className="rounded-xl cursor-pointer"
            onClick={() => signUp.verifications.sendEmailCode()}
          >
            I need a new code
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit}>
          <motion.div
            className="flex flex-col   p-6 py-10 justify-center items-center mx-5  my-4 "
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: easeInOut, duration: 0.3 }}
          >
            <Card className="p-6  rounded-xl ">
              <CardHeader className="p-6 pb-4">
                <CardTitle className="flex justify-center items-center font-bold text-4xl tracking-tight pb-2">
                  Create an account
                </CardTitle>
                <CardDescription className="flex justify-center items-center tracking-tight">
                  Start selling or explore components for free
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5 p-6 pt-0">
                <div className="space-y-1.5">
                  <Label htmlFor="signup-name">Full name</Label>
                  <Input
                    id="signup-name"
                    name="username"
                    className="rounded-lg py-1"
                    placeholder="Ada Lovelace"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    name="emailAddress"
                    className="rounded-lg py-1"
                    type="email"
                    placeholder="you@company.com"
                  />
                  {errors.fields.emailAddress && (
                    <p>{errors.fields.emailAddress.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    className="rounded-lg py-1"
                    placeholder="password"
                  />
                  {/* {errors.fields.password&&<p>{errors.fields.password.message}</p>} */}
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  By continuing you agree to our Terms and Privacy Policy.
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  className="w-full transition-transform active:scale-[0.96] cursor-pointer"
                  type="submit"
                  disabled={fetchStatus === "fetching"}
                >
                  Create account
                </Button>
              </CardFooter>
            </Card>
            <div id="clerk-captcha" className="p-6" />
          </motion.div>
        </form>
      )}
    </div>
  );
}
