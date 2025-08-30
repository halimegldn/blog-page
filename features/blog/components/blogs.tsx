import type { Blog } from "@/lib/generated/prisma"
import { Star, Phone, PencilIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function BlogHome({ blogs }: { blogs: Blog[] }) {
    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col gap-6">
                    {blogs.map((blog) => (
                        <Card
                            key={blog.id}
                            className="group hover:shadow-xl transition-all duration-300 border-0 bg-card overflow-hidden hover:-translate-y-1 relative"
                        >
                            <Link
                                href={`/blog/${blog.id}/detail`}
                                className="absolute top-3 right-3 p-1 bg-white rounded-full shadow hover:bg-gray-100 transition"
                            >
                                <PencilIcon className="w-5 h-5 text-gray-500 hover:text-blue-500" />
                            </Link>

                            <CardContent className="p-0">
                                <div className="h-2 bg-gradient-to-r from-primary to-accent"></div>

                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors line-clamp-2 flex-1">
                                            {blog.name}
                                        </h3>
                                        {blog.isLike && (
                                            <div className="ml-3 flex-shrink-0">
                                                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                                                    <Star className="w-4 h-4 text-accent fill-current" />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">{blog.blog}</p>

                                    <div className="space-y-3">
                                        {blog.telephone && (
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                                                    <Phone className="w-3 h-3 text-primary" />
                                                </div>
                                                <span className="font-medium">{blog.telephone}</span>
                                            </div>
                                        )}

                                        {blog.isLike && (
                                            <div className="inline-flex items-center gap-1 px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                                                <Star className="w-3 h-3 fill-current" />
                                                Sabitlenmiş
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {blogs.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                            <PencilIcon className="w-12 h-12 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Henüz blog yazısı yok</h3>
                        <p className="text-muted-foreground">İlk blog yazınızı oluşturmak için başlayın</p>
                    </div>
                )}
            </div>
        </div>
    )
}
