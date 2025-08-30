"use client"

import type React from "react"

import { startTransition, useActionState, useState } from "react"
import { UpdateBlog } from "../actions"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Blog } from "@/lib/generated/prisma"
import { Edit3, Phone, Star, Save } from "lucide-react"

export function UpdateBlogForm({ blog }: { blog: Blog }) {
    const [state, formAction] = useActionState(UpdateBlog, null)
    const [editName, setEditName] = useState(blog.name)
    const [editBlog, setEditBlog] = useState(blog.blog)
    const [editTelephone, setEditTelephone] = useState(blog.telephone)
    const [editIsLike, setEditIsLike] = useState(blog.isLike)

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault()
        const formData = new FormData()
        formData.set("id", blog.id)
        formData.set("name", editName)
        formData.set("blog", editBlog)
        formData.set("telephone", editTelephone)
        formData.set("isLike", editIsLike ? "true" : "false")

        startTransition(() => {
            formAction(formData)
        })
    }

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-2xl mx-auto">
                <Card className="shadow-lg border-0 bg-card">
                    <CardHeader className="text-center pb-8">
                        <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Edit3 className="w-8 h-8 text-accent" />
                        </div>
                        <CardTitle className="text-3xl font-bold text-card-foreground">Blog Yazısını Düzenle</CardTitle>
                        <p className="text-muted-foreground mt-2">Blog yazınızı güncelleyin ve değişikliklerinizi kaydedin</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdate} className="space-y-6">
                            {/* Name */}
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-sm font-semibold text-card-foreground">
                                    Blog Başlığı
                                </Label>
                                <Input
                                    id="name"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="h-12 bg-input border-border focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                                />
                                {state?.errors?.name?.map((error: string) => (
                                    <p key={error} className="text-sm text-destructive flex items-center gap-1">
                                        <span className="w-1 h-1 bg-destructive rounded-full"></span>
                                        {error}
                                    </p>
                                ))}
                            </div>

                            {/* Blog */}
                            <div className="space-y-2">
                                <Label htmlFor="blog" className="text-sm font-semibold text-card-foreground">
                                    Blog İçeriği
                                </Label>
                                <Textarea
                                    id="blog"
                                    value={editBlog}
                                    onChange={(e) => setEditBlog(e.target.value)}
                                    rows={8}
                                    className="bg-input border-border focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                                />
                                {state?.errors?.blog?.map((error: string) => (
                                    <p key={error} className="text-sm text-destructive flex items-center gap-1">
                                        <span className="w-1 h-1 bg-destructive rounded-full"></span>
                                        {error}
                                    </p>
                                ))}
                            </div>

                            {/* Telephone */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="telephone"
                                    className="text-sm font-semibold text-card-foreground flex items-center gap-2"
                                >
                                    <Phone className="w-4 h-4" />
                                    İletişim Telefonu
                                </Label>
                                <Input
                                    id="telephone"
                                    value={editTelephone}
                                    onChange={(e) => setEditTelephone(e.target.value)}
                                    className="h-12 bg-input border-border focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                                />
                                {state?.errors?.telephone?.map((error: string) => (
                                    <p key={error} className="text-sm text-destructive flex items-center gap-1">
                                        <span className="w-1 h-1 bg-destructive rounded-full"></span>
                                        {error}
                                    </p>
                                ))}
                            </div>

                            {/* Checkbox */}
                            <div className="flex items-center gap-3 p-4 bg-muted rounded-lg border border-border">
                                <input
                                    type="checkbox"
                                    id="isLike"
                                    checked={editIsLike}
                                    onChange={() => setEditIsLike(!editIsLike)}
                                    className="w-5 h-5 text-accent bg-background border-border rounded focus:ring-2 focus:ring-accent/20"
                                />
                                <Label
                                    htmlFor="isLike"
                                    className="text-sm font-medium text-card-foreground flex items-center gap-2 cursor-pointer"
                                >
                                    <Star className="w-4 h-4 text-accent" />
                                    Sabitlenmiş Blog Yazısı
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                            >
                                <Save className="w-5 h-5" />
                                Değişiklikleri Kaydet
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
