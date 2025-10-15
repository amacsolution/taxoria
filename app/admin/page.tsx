import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, BookOpen, BarChart3, Users } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Panel administracyjny | Taxoria",
  description: "Zarządzanie treścią strony Taxoria",
}

export default async function AdminDashboardPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  // Get statistics
  const { count: servicesCount } = await supabase.from("services").select("*", { count: "exact", head: true })

  const { count: blogPostsCount } = await supabase.from("blog_posts").select("*", { count: "exact", head: true })

  const { count: publishedPostsCount } = await supabase
    .from("blog_posts")
    .select("*", { count: "exact", head: true })
    .eq("is_published", true)

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Panel administracyjny</h1>
          <p className="text-muted-foreground">Witaj, {user.email}</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Usługi</CardTitle>
              <FileText className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{servicesCount || 0}</div>
              <p className="text-xs text-muted-foreground">Aktywnych usług</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Wpisy blogowe</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{blogPostsCount || 0}</div>
              <p className="text-xs text-muted-foreground">Wszystkich wpisów</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Opublikowane</CardTitle>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{publishedPostsCount || 0}</div>
              <p className="text-xs text-muted-foreground">Opublikowanych wpisów</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Użytkownik</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Admin</div>
              <p className="text-xs text-muted-foreground">Zalogowany</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-burgundy-700" />
                Zarządzaj usługami
              </CardTitle>
              <CardDescription>Dodawaj, edytuj i usuwaj usługi księgowe</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/admin/services"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-burgundy-700 text-white hover:bg-burgundy-800 h-10 px-4 py-2"
              >
                Przejdź do usług
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-burgundy-700" />
                Zarządzaj blogiem
              </CardTitle>
              <CardDescription>Twórz i publikuj wpisy blogowe dla SEO</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/admin/blog"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-burgundy-700 text-white hover:bg-burgundy-800 h-10 px-4 py-2"
              >
                Przejdź do bloga
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
