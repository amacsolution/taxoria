"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Loader2, ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"
import type { BlogPost } from "@/lib/types/database"

interface BlogPostFormProps {
  post?: BlogPost
}

export function BlogPostForm({ post }: BlogPostFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    slug: post?.slug || "",
    title: post?.title || "",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    featured_image: post?.featured_image || "",
    author_name: post?.author_name || "Taxoria",
    category: post?.category || "",
    tags: post?.tags?.join(", ") || "",
    meta_title: post?.meta_title || "",
    meta_description: post?.meta_description || "",
    is_published: post?.is_published ?? false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const supabase = getSupabaseBrowserClient()

      const dataToSave = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        published_at: formData.is_published ? post?.published_at || new Date().toISOString() : null,
      }

      if (post) {
        // Update existing post
        const { error } = await supabase.from("blog_posts").update(dataToSave).eq("id", post.id)

        if (error) throw error
      } else {
        // Create new post
        const { error } = await supabase.from("blog_posts").insert([dataToSave])

        if (error) throw error
      }

      router.push("/admin/blog")
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Wystąpił błąd podczas zapisywania")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!post) return
    if (!confirm("Czy na pewno chcesz usunąć ten wpis?")) return

    setLoading(true)
    try {
      const supabase = getSupabaseBrowserClient()
      const { error } = await supabase.from("blog_posts").delete().eq("id", post.id)

      if (error) throw error

      router.push("/admin/blog")
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Wystąpił błąd podczas usuwania")
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">{error}</div>}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Tytuł *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
                disabled={loading}
                placeholder="jak-wybrac-biuro-rachunkowe"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Krótki opis *</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              required
              disabled={loading}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Treść *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
              disabled={loading}
              rows={12}
              placeholder="Możesz używać HTML"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category">Kategoria</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                disabled={loading}
                placeholder="Poradniki"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="author_name">Autor</Label>
              <Input
                id="author_name"
                value={formData.author_name}
                onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tagi (oddzielone przecinkami)</Label>
            <Input
              id="tags"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              disabled={loading}
              placeholder="księgowość, podatki, porady"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="featured_image">URL obrazka wyróżniającego</Label>
            <Input
              id="featured_image"
              value={formData.featured_image}
              onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
              disabled={loading}
              placeholder="/images/blog-post.jpg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="meta_title">Meta tytuł (SEO)</Label>
              <Input
                id="meta_title"
                value={formData.meta_title}
                onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="meta_description">Meta opis (SEO)</Label>
              <Input
                id="meta_description"
                value={formData.meta_description}
                onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_published"
              checked={formData.is_published}
              onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
              disabled={loading}
              className="w-4 h-4 rounded border-gray-300"
            />
            <Label htmlFor="is_published" className="cursor-pointer">
              Opublikuj wpis
            </Label>
          </div>

          <div className="flex items-center justify-between pt-6 border-t">
            <Button type="button" asChild variant="ghost">
              <Link href="/admin/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anuluj
              </Link>
            </Button>

            <div className="flex items-center gap-2">
              {post && (
                <Button type="button" onClick={handleDelete} variant="destructive" disabled={loading}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Usuń
                </Button>
              )}
              <Button type="submit" className="bg-burgundy-700 hover:bg-burgundy-800" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Zapisywanie...
                  </>
                ) : (
                  "Zapisz"
                )}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
