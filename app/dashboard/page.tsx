
import prisma from "@/lib/db"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import Waitscreen from "@/Components/WaitScreen"





export async function Dashboard() {
    
const{userId} = await auth()
    
    
    
      if(!userId){
          redirect("/sign-in")
       
      
          //handling undefined and null 
      }
     const [buyer,creator] =  await Promise.all([
      await prisma.buyer.findUnique({where:{clerkID:userId}}),
      await prisma.creator.findUnique({where:{clerkID:userId}})        ]
     )

    if(buyer){
      redirect("/dashboard/buyer")
    }
     if(creator){
      redirect("/dashboard/creator")
    }
return <Waitscreen></Waitscreen>

}