import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req:NextRequest){
    const{userId} = await auth()
    if(!userId){
        return NextResponse.json({message:"please sign-in"},{status:401})
    }
  
    try {
      const creator =  await prisma.creator.findUnique({
            where:{clerkId:userId}
        })
        if(!creator){
         return NextResponse.json({message:"creator not found"},{status:403})
        }

        
       
    } catch (error) {
        
    }
}