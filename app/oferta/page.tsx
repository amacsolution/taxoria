import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Calculator, Users, FileText, Briefcase, ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Oferta - Usługi księgowe | Biuro rachunkowe Taxoria",
  description:
    "Kompleksowe usługi księgowe: kadry i płace, księgi podatkowe, księgi rachunkowe, outsourcing. Profesjonalna obsługa firm w Zielonej Górze.",
  keywords: "usługi księgowe, kadry i płace, księgi rachunkowe, księgi podatkowe, outsourcing księgowy, Zielona Góra",
}

const iconMap: Record<string, any> = {
  Users,
  Calculator,
  FileText,
  Briefcase,
}

export default async function OfertaPage() {
  const supabase = await getSupabaseServerClient()
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("order_index", { ascending: true })

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-500/80 to-gray-600/80 z-10" />
        <Image
          src="/professional-accounting-services-office.jpg"
          alt="Oferta usług księgowych"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Poznaj naszą ofertę</h1>
          <p className="text-xl text-white/90">Kompleksowe usługi księgowe dla Twojej firmy</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services?.map((service) => {
              const Icon = iconMap[service.icon || "FileText"] || FileText
              return (
                <Card key={service.slug} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full">
                    <Image
                      src={service.image_url || "/placeholder.svg?height=400&width=600"}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-burgundy-100 rounded-lg">
                        <Icon className="w-6 h-6 text-burgundy-700" />
                      </div>
                      <CardTitle className="text-2xl text-burgundy-900">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">{service.short_description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full bg-burgundy-700 hover:bg-burgundy-800">
                      <Link href={`/oferta/${service.slug}`}>
                        Zobacz więcej
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-burgundy-900 mb-12 text-center">Nasze usługi w skrócie</h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {services?.map((service) => (
              <Link
                key={service.slug}
                href={`/oferta/${service.slug}`}
                className="group p-6 bg-white rounded-xl border-2 border-transparent hover:border-burgundy-700 transition-all"
              >
                <h3 className="text-xl font-bold text-burgundy-900 group-hover:text-burgundy-700 transition-colors">
                  {service.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-burgundy-900 mb-8 text-center">
            Potrzebujesz spersonalizowanej oferty?
          </h2>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Imię i Nazwisko *
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Adres e-mail *
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">
                Numer telefonu *
              </label>
              <input
                type="tel"
                id="phone"
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              />
            </div>

            <div>
              <label htmlFor="invoices" className="block text-sm font-medium mb-2">
                Ilość faktur miesięcznie *
              </label>
              <input
                type="number"
                id="invoices"
                required
                min="0"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              />
            </div>

            <div>
              <label htmlFor="service" className="block text-sm font-medium mb-2">
                Wybierz ofertę
              </label>
              <select
                id="service"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              >
                <option value="">Wybierz...</option>
                <option value="kadry">Kadry i Płace</option>
                <option value="rachunkowe">Księgi rachunkowe</option>
                <option value="podatkowe">Księgi podatkowe</option>
                <option value="outsourcing">Outsourcing rachunkowości</option>
              </select>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium mb-2">
                Wybierz datę rozpoczęcia współpracy
              </label>
              <input
                type="date"
                id="date"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              />
            </div>

            <Button type="submit" size="lg" className="w-full bg-burgundy-700 hover:bg-burgundy-800">
              Wyślij wiadomość
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
