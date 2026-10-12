"use client"
import { useEffect } from "react";
import {useRouter } from "next/navigation";

export default function Waitscreen(){
    const router = useRouter()
    useEffect(() => {
    const id =   setInterval(() => {
        router.refresh()
      }, 1500);
    
      return () => {
      clearInterval(id)
      }
    }, [router])

    return <p className="flex justify-center items-center">Setting up your account</p>
    
}