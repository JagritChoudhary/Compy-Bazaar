import { auth } from "@clerk/nextjs/server";
import prisma from "./db";

export async function getCreator(){
    const{userId} = await auth()
    if(!userId) return null
   const creator= await prisma.creator.findUnique({
        where:{clerkId:userId
        }
    })
    if(!creator || !creator.OnboardingComplete) return null
    return creator
}

export async function getBuyer(){
    const{userId} = await auth()
    if(!userId) return null
    const buyer = await prisma.buyer.findUnique({where:{clerkId:userId}})
    if(!buyer) return null
    return buyer
}