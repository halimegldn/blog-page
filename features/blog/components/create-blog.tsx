"use client"

import type React from "react"

import { startTransition, useActionState, useState } from "react"
import { CreateBlog } from "../actions"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Blog } from "@/lib/generated/prisma"
import { PenTool, Phone, Star } from "lucide-react"

export function CreateBlogForm({ blogs }: { blogs: Blog[] }) {
    const [state, formAction] = useActionState(CreateBlog, null)
    const [name, setName] = useState("")
    const [blog, setBlog] = useState("")
    const [telephone, setTelephone] = useState("")
    const [isLike, setIsLike] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append("name", name)
        formData.append("blog", blog)
        formData.append("telephone", telephone)
        formData.append("isLike", isLike ? "true" : "false")

        startTransition(() => {
            formAction(formData)
        })
    }

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-2xl mx-auto">
                <Card className="shadow-lg border-0 bg-card">
                    <CardHeader className="text-center pb-8">
                        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <PenTool className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-bold text-card-foreground">Yeni Blog Yazısı Oluştur</CardTitle>
                        <p className="text-muted-foreground mt-2">Fikirlerinizi paylaşmak için yeni bir blog yazısı oluşturun</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name */}
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-sm font-semibold text-card-foreground">
                                    Blog Başlığı
                                </Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Blog yazınızın başlığını girin..."
                                    className="h-12 bg-input border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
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
                                    value={blog}
                                    onChange={(e) => setBlog(e.target.value)}
                                    placeholder="Blog yazınızın içeriğini buraya yazın..."
                                    rows={8}
                                    className="bg-input border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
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
                                    value={telephone}
                                    onChange={(e) => setTelephone(e.target.value)}
                                    placeholder="İletişim telefon numaranız..."
                                    className="h-12 bg-input border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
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
                                    checked={isLike}
                                    onChange={() => setIsLike(!isLike)}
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
                                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base transition-all duration-200 shadow-md hover:shadow-lg"
                            >
                                Blog Yazısını Kaydet
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
