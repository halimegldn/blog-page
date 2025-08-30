import { BlogHome } from "@/features/blog/components/blogs"
import { getBlogs } from "@/features/blog/data"
import { PencilIcon, Plus, Star, Phone } from "lucide-react"
import Link from "next/link"

export default async function BlogPage() {
    const blogs = await getBlogs()

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-indigo-100/20"></div>
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.3) 1px, transparent 0)",
                        backgroundSize: "20px 20px",
                    }}
                ></div>
            </div>

            <div className="relative z-10 p-6 max-w-6xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Blog Yönetimi
                    </h1>
                    <p className="text-gray-600 text-lg">Bloglarınızı yönetin ve düzenleyin</p>
                </div>

                <Link
                    href="/blog/create"
                    className="fixed bottom-8 right-8 z-20 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
                >
                    <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                </Link>
                <BlogHome blogs={blogs} />

                {blogs.length === 0 && (
                    <div className="text-center py-16">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 max-w-md mx-auto shadow-lg">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Henüz blog yok</h3>
                            <p className="text-gray-600 mb-6">İlk blogunuzu oluşturmak için başlayın</p>
                            <Link
                                href="/blog/create"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                            >
                                <Plus className="w-5 h-5" />
                                Blog Oluştur
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
