import { getCreator } from "@/lib/auth-helper";
import { draftSchema } from "@/lib/component_validation/validation";
import prisma from "@/lib/db";
import { makeSlug } from "@/lib/slug";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req:NextRequest){
  const creator = await getCreator()
  if(!creator){
    return NextResponse.json({message:"please sign-in"},{status:403})
  }
  const parsed = draftSchema.safeParse(await req.json())  //req is async 
  if(!parsed.success){
    return NextResponse.json({message:"invalid format",errors: parsed.error.issues})
  }
  const product = await prisma.products.create({
    data:{...parsed.data , slug:makeSlug(parsed.data.title), creatorId:creator.id}
  })
  return NextResponse.json({product,message:"product successfully created"},{status:201})

}
export async function GET(){
  const creator  =  await getCreator()
  if(!creator){
     return NextResponse.json({message:"please sign-in"},{status:403})
  }
  const products = await prisma.products.findMany({
    where:{creatorId:creator.id},
    orderBy:{createdAt:"desc"}
  })
  return NextResponse.json(products)
}

