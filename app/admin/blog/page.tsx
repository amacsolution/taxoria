import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Plus, Edit, Calendar } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Zarządzanie blogiem | Panel administracyjny Taxoria",
  description: "Zarządzaj wpisami blogowymi",
}

export default async function AdminBlogPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  const { data: posts } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Zarządzanie blogiem</h1>
            <p className="text-muted-foreground">Twórz i publikuj wpisy blogowe dla SEO</p>
          </div>
          <Button asChild className="bg-burgundy-700 hover:bg-burgundy-800">
            <Link href="/admin/blog/new">
              <Plus className="w-4 h-4 mr-2" />
              Nowy wpis
            </Link>
          </Button>
        </div>

        <div className="grid gap-6">
          {posts?.map((post) => (
            <Card key={post.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <CardTitle className="text-xl">{post.title}</CardTitle>
                      <Badge variant={post.is_published ? "default" : "secondary"}>
                        {post.is_published ? "Opublikowany" : "Szkic"}
                      </Badge>
                      {post.category && (
                        <Badge variant="outline" className="border-burgundy-700 text-burgundy-700">
                          {post.category}
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/blog/${post.id}`}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edytuj
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.published_at
                      ? new Date(post.published_at).toLocaleDateString("pl-PL")
                      : new Date(post.created_at).toLocaleDateString("pl-PL")}
                  </span>
                  <span>•</span>
                  <span>Autor: {post.author_name}</span>
                  {post.tags && post.tags.length > 0 && (
                    <>
                      <span>•</span>
                      <span>Tagi: {post.tags.join(", ")}</span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {(!posts || posts.length === 0) && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">Brak wpisów. Dodaj pierwszy wpis blogowy.</p>
                <Button asChild className="bg-burgundy-700 hover:bg-burgundy-800">
                  <Link href="/admin/blog/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Nowy wpis
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
