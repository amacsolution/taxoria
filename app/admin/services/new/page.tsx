import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { ServiceForm } from "@/components/admin/service-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nowa usługa | Panel administracyjny Taxoria",
}

export default async function NewServicePage() {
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
          <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Nowa usługa</h1>
          <p className="text-muted-foreground">Dodaj nową usługę księgową</p>
        </div>

        <ServiceForm />
      </main>
    </div>
  )
}
