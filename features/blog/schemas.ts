import z from "zod";

export const BlogSchema = z.object({
    name: z.string().trim().min(1, { message: "Yazar adı zorunludur." }).max(100, { message: "Yazar adı en fazla 100 karakter olabilir." }),
    blog: z.string().trim().min(1, { message: "Yazarın metni zorunludur. " }).max(2000, { message: "Yazarın metni en fazla 2000 karakter olabilir." }),
    telephone: z.string().optional(),
    isLike: z.boolean().optional(),
})