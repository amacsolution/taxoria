import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Plus, Edit, Eye, EyeOff } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Zarządzanie usługami | Panel administracyjny Taxoria",
  description: "Zarządzaj usługami księgowymi",
}

export default async function AdminServicesPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  const { data: services } = await supabase.from("services").select("*").order("order_index", { ascending: true })

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Zarządzanie usługami</h1>
            <p className="text-muted-foreground">Dodawaj, edytuj i zarządzaj usługami księgowymi</p>
          </div>
          <Button asChild className="bg-burgundy-700 hover:bg-burgundy-800">
            <Link href="/admin/services/new">
              <Plus className="w-4 h-4 mr-2" />
              Dodaj usługę
            </Link>
          </Button>
        </div>

        <div className="grid gap-6">
          {services?.map((service) => (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <Badge variant={service.is_active ? "default" : "secondary"} className="flex items-center gap-1">
                        {service.is_active ? (
                          <>
                            <Eye className="w-3 h-3" />
                            Aktywna
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            Nieaktywna
                          </>
                        )}
                      </Badge>
                    </div>
                    <CardDescription>{service.short_description}</CardDescription>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/services/${service.id}`}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edytuj
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Slug: {service.slug}</span>
                  <span>•</span>
                  <span>Kolejność: {service.order_index}</span>
                  {service.icon && (
                    <>
                      <span>•</span>
                      <span>Ikona: {service.icon}</span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {(!services || services.length === 0) && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">Brak usług. Dodaj pierwszą usługę.</p>
                <Button asChild className="bg-burgundy-700 hover:bg-burgundy-800">
                  <Link href="/admin/services/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Dodaj usługę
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
