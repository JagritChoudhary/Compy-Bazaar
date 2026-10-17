import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req:NextRequest){
    const{userId} = await auth()
    if(!userId){
        return NextResponse.json({message:"please sign-in"},{status:400})
    }
    // try {
    //     await prisma.products.create({
            
    //     })
    // } catch (error) {
        
    // }
}