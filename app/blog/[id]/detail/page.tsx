import { prisma } from "@/lib/prisma";
import { UpdateBlogForm } from "@/features/blog/components/update-blog";
import { getBlogId } from "@/features/blog/data";

export default async function BlogDetailPage({ params }: { params: { id: string } }) {

    const blog = await getBlogId(params.id);

    if (!blog) {
        return <div>Blog bulunamadı</div>;
    }

    return (
        <div className="p-4">
            <UpdateBlogForm blog={blog} />
        </div>
    );
}
