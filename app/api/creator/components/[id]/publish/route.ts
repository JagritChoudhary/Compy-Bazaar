import { getCreator } from "@/lib/auth-helper"
import { publishSchema } from "@/lib/component_validation/validation"
import prisma from "@/lib/db"
import { NextResponse } from "next/server"


export async function PATCH(_req:Request,{params}:{params:Promise<{id:string}>}){
    const creator = await getCreator()
      if(!creator){
        return NextResponse.json({message:"please sign-in"},{status:403})
      }
      const{id} = await params
      const product = await prisma.products.findFirst({                   //product will only exist if id exist
        where:{id,creatorId:creator.id}
      })
      if (!product) return NextResponse.json({ message: "Not found" }, { status: 404 });

      const result =  publishSchema.safeParse(product)
      if(!result.success){
        return NextResponse.json(
    {
      message: "Complete all required fields before publishing",
      errors: result.error.issues,
    },
    { status: 400 }
  );
      }
      const updated = await prisma.products.update({
        where:{id},                //shorthand
        data:{status:"PUBLISHED"}
      }
      )
      return NextResponse.json(updated)
      }
