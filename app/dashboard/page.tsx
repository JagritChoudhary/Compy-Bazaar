"use client"
import {  useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"




export function Dashboard() {
    const{isLoaded,isSignedIn} = useUser()

  const router = useRouter()
    
    



}