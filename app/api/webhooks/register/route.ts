import {verifyWebhook} from "@clerk/nextjs/webhooks"
import prisma from "@/lib/db"
import {NextRequest, NextResponse} from "next/server"


export  async function POST(req:NextRequest){
try {
    const evnt = await verifyWebhook(req)
    if(!evnt){
        console.error("invalid req");
        
    }
    const{id} = evnt.data
    const evntType = evnt.type
    console.log(`webhook received with ${id} and type ${evntType}`);

    if(evntType ==="user.created"){
        const{id,username,email_addresses,unsafe_metadata} = evnt.data
        const role = unsafe_metadata?.role == "creator"? "creator" : "buyer" 
        if(role==="creator"){
        await prisma.buyer.upsert({
            where:{clerkID:id},
            update :{},
            create:{
                clerkID:id,
                name:`${username}`,
                email:email_addresses[0].email_address,
                
            }
        })}
        else{
            await prisma.buyer.upsert({
            where:{clerkID:id},
            update :{},
            create:{
                clerkID:id,
                name:`${username}`,
                  email:email_addresses[0].email_address,}

        })}
    }
    return NextResponse.json({message:"User Created"} ,{status:200})
} catch (err) {
    console.error("Error verifying webhook",err);
    return NextResponse.json({message:"Error verifying webhook"},{status:400})
    
}


}
