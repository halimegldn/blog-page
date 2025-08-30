import { prisma } from "@/lib/prisma";

export async function getBlogs() {
    try {
        const blogs = await prisma.blog.findMany({
            orderBy: { updatedAt: 'desc' },
        })
        return blogs;
    }
    catch (error) {
        console.log("Database error", error);
        throw new Error("Blog yazıları yüklenirken hata oluştu.");
    }
}

export async function getBlogId(id: string) {
    try {
        const blog = await prisma.blog.findUnique({
            where: { id },
        })
        return blog;
    }
    catch (error) {
        console.log("Database error", error);
        throw new Error("Blog yazıları yüklenirken hata oluştu.");
    }
}