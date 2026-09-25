"use client";

import { useAuth, useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { NextResponse } from "next/server";
import React from "react";
import * as z from "zod";

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const BuyerSchema = z.object({
    name: z.string(),
    email: z.email("Enter valid email address"),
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
      const emailAddress = formdata.get("email") as string;
      const password = formdata.get("password") as string;
      const name = formdata.get("username");

      const { error } = await signUp.password({
        emailAddress,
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
}
//now verification redirection decorate url and page design and logic.
