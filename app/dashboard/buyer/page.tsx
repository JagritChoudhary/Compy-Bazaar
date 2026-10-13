"use client"

import { motion } from "motion/react"
import {Card,CardDescription,CardTitle} from "@/Components/ui/card-hover-effect"




export default function BuyerDashboard(){
return(<motion.div
className="flex items-center justify-center gap2">
   
   <Card>
    <CardTitle>
        <h1>Component 1</h1>
    </CardTitle>
    <CardDescription>Cute component</CardDescription>

   </Card>
   <Card>
    <CardTitle>
        <h1>Component 1</h1>
    </CardTitle>
    <CardDescription>Cute component</CardDescription>

   </Card>

</motion.div>)
}