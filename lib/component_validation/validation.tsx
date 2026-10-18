import z from "zod";
export const productTypeEnum = z.enum(["COMPONENT", "CODE_SNIPPET", "LOGO"]);
export const draftSchema= z.object({
    title:z.string().trim().min(3).max(30),
    image:z.string().optional(),
    fileUrl:z.string().optional(),
    type:productTypeEnum.optional(),
    description:z.string().max(1500).optional(),
    price:z.int().default(0).optional(),
    tags:z.array(z.string().trim().min(1).max(20)).min(10).default([])
})
export const publishSchema = draftSchema.required({
    tags:true,
    description:true,
    image:true,
    price:true,
    fileUrl:true
})
export type draftInput = z.infer<typeof draftSchema> 