import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { BlogPostForm } from "@/components/admin/blog-post-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nowy wpis | Panel administracyjny Taxoria",
}

export default async function NewBlogPostPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Nowy wpis</h1>
          <p className="text-muted-foreground">Utwórz nowy wpis blogowy</p>
        </div>

        <BlogPostForm />
      </main>
    </div>
  )
}
