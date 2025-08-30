import { CreateBlogForm } from "@/features/blog/components/create-blog";
import { getBlogs } from "@/features/blog/data";

export default async function CreateBlogPage() {
    const blogs = await getBlogs();

    return (
        <div>
            <CreateBlogForm blogs={blogs} />
        </div >
    );
}