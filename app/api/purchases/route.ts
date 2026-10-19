import { getBuyer } from "@/lib/auth-helper";
import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";



const priceSchema = z.object({productId:z.string().min(1)})
export async function POST(req:NextRequest){
const buyer = await getBuyer()
if (!buyer) return NextResponse.json({ message: "Please Sign-in" }, { status: 403 });

const parsed = priceSchema.safeParse(await req.json())
if(!parsed.success){
    if (!parsed.success) return NextResponse.json({ message: "Invalid data" }, { status: 400 })
}

const product = await prisma.products.findFirst({
    where:{id:parsed.data.productId,status:"PUBLISHED"}
})
if(!product){return NextResponse.json({message:"Can't find product"},{status:404})}
try {
    const purchase = await prisma.purchase.create({
        data:{buyerId:buyer.id,productId:product.id,price:product.price}
    })
    return NextResponse.json(purchase,{status:201})
} catch (error) {
    if((error as{code?:string}).code==="P2002"){
        return NextResponse.json({message:"Already purchased"},{status:409}) //2002 is for unique constraint 
    }
    console.error(error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
}

}