
import prisma from "@/lib/db"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import Waitscreen from "@/Components/WaitScreen"





export default async function Dashboard() {
    
const{userId} = await auth()
    
    
    
      if(!userId){
          redirect("/sign-in")
       
      
          //handling undefined and null 
      }
     const [buyer,creator] =  await Promise.all([
       prisma.buyer.findUnique({where:{clerkID:userId}}),
       prisma.creator.findUnique({where:{clerkID:userId}}) ] //we dont need to write await here as we wrote above
     )

    if(buyer){
      redirect("/dashboard/buyer")
    }
     if(creator){
      redirect("/dashboard/creator")
    }
return <Waitscreen></Waitscreen>

}