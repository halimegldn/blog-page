"use server";

import { prisma } from "@/lib/prisma";
import { BlogSchema } from "./schemas";

export async function CreateBlog(prevState: any, formData: FormData) {
    const validationFields = BlogSchema.safeParse({
        name: formData.get("name"),
        blog: formData.get("blog"),
        telephone: formData.get("telephone"),
        isLike: formData.get("isLike") === "true",
    })

    if (!validationFields.success) {
        return {
            success: false,
            errors: validationFields.error.flatten().fieldErrors,
            error: "Geçersiz alanlar mevcut, blog oluşturulamadı.",
            message: "Eksik alanlar mevcut. Blog oluşturulamadı."
        };
    }

    const { name, blog, telephone, isLike } = validationFields.data;

    try {
        await prisma.blog.create({
            data: {
                name,
                blog,
                telephone: telephone ?? "",
                isLike: isLike ?? false,
            },
        });

        return {
            success: true,
            redirect: "/"
        }

    } catch (error) {
        console.error("Error creating blog", error);
        return { success: false, error: "Blog yazısı oluşturulurken bir hata oluştu." };
    }

}

export async function UpdateBlog(prevState: any, formData: FormData) {
    const id = formData.get("id") as string;

    const validationFields = BlogSchema.safeParse({
        name: formData.get("name")?.toString() ?? prevState.name,
        blog: formData.get("blog")?.toString() ?? prevState.blog,
        telephone: formData.get("telephone")?.toString() ?? prevState.telephone,
        isLike: formData.get("isLike") === "true",
    })

    if (!validationFields.success) {
        console.error("Zod update hataları:", validationFields.error.flatten().fieldErrors);
        if (!validationFields.success) {
            return {
                success: false,
                errors: validationFields.error.flatten().fieldErrors,
                error: "Geçersiz alanlar mevcut, blog güncellenemedi.",
                message: "Eksik alanlar mevcut. Blog güncellenemedi."
            };
        }
    }
    const { name, blog, telephone, isLike } = validationFields.data;

    try {
        await prisma.blog.update({
            where: { id },
            data: {
                name,
                blog,
                telephone,
                isLike,
            },
        });
    } catch (error) {
        console.error("Error updating Blog", error);
        return { success: false, error: "Blog yazısı güncellenirken bir hata oluştu." };
    }

}
