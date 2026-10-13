import {verifyWebhook} from "@clerk/nextjs/webhooks"
import prisma from "@/lib/db"
import {NextRequest, NextResponse} from "next/server"


export  async function POST(req:NextRequest){
try {
    const evnt = await verifyWebhook(req)
    
    const evntType = evnt.type
    console.log(`webhook received with type ${evntType}`);

    if(evntType ==="user.created"){
        const{id,username,email_addresses,unsafe_metadata} = evnt.data
        const role = unsafe_metadata?.role == "creator"? "creator" : "buyer" //extra validation
        const name = username ??"" //to avoid null 
      

        if(role==="creator"){
        await prisma.creator.upsert({
            where:{clerkId:id},
            update :{},
            create:{
                clerkId:id,
                name:name,
                email:email_addresses[0].email_address,
                
            }
        })}
        else{
            await prisma.buyer.upsert({
            where:{clerkId:id},
            update :{},
            create:{
                clerkId:id,
                name:name,
                  email:email_addresses[0].email_address,}

        })}
    }
    return NextResponse.json({message:"User Created"} ,{status:200})
} catch (err) {
    console.error("Error verifying webhook",err);
    return NextResponse.json({message:"Error verifying webhook"},{status:400})
    
}


}
