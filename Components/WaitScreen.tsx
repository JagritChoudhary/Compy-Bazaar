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

    return <p>Setting up your account</p>
    
}