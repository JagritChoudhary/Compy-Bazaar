import prisma from "@/lib/db";
import { NextResponse } from "next/server";



export async function GET(){
    const products = await prisma.products.findMany({
       where:{status:"PUBLISHED"},
       select:{id:true,slug:true, tags:true,
    description:true,
    image:true,
    price:true,
    fileUrl:true,
        creator:{select:{name:true,avatar:true},}    },
        orderBy:{createdAt:"desc"}
    })
    return NextResponse.json(products)
}