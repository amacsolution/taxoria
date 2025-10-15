import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ArrowLeft, TrendingUp, Users, Shield, Target } from "lucide-react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getSupabaseStaticClient } from "@/lib/supabase/static"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function generateStaticParams() {
  const supabase = getSupabaseStaticClient()
  const { data: services } = await supabase.from("services").select("slug").eq("is_active", true)

  return (
    services?.map((service) => ({
      slug: service.slug,
    })) || []
  )
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = await getSupabaseServerClient()
  const { data: service } = await supabase.from("services").select("*").eq("slug", params.slug).single()

  if (!service) {
    return {
      title: "Usługa nie znaleziona | Taxoria",
    }
  }

  return {
    title: `${service.title} | Biuro rachunkowe Taxoria`,
    description: service.short_description,
    keywords: `${service.title}, usługi księgowe, biuro rachunkowe, Zielona Góra`,
  }
}

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const supabase = await getSupabaseServerClient()
  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("slug", params.slug)
    .eq("is_active", true)
    .single()

  if (!service) {
    notFound()
  }

  const features = (service.features as string[]) || []

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/90 to-burgundy-700/90 z-10" />
        <Image
          src={service.image_url || "/placeholder.svg?height=400&width=800"}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{service.title}</h1>
          <p className="text-xl text-white/90">{service.short_description}</p>
        </div>
      </section>

      {/* Back Button */}
      <section className="py-6 bg-background border-b">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="text-burgundy-700 hover:text-burgundy-800">
            <Link href="/oferta">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do oferty naszego biura
            </Link>
          </Button>
        </div>
      </section>

      {/* Service Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div
              className="text-lg text-foreground/90 leading-relaxed mb-8"
              dangerouslySetInnerHTML={{ __html: service.description }}
            />

            {features.length > 0 && (
              <ul className="space-y-4 mt-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-burgundy-700 flex-shrink-0 mt-1" />
                    <span className="text-foreground/90 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-burgundy-900 mb-12 text-center">Co nas cechuje?</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-burgundy-800 text-white rounded-xl p-6 text-center">
              <Target className="w-10 h-10 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Skuteczne rozwiązania</h3>
              <p className="text-sm text-white/90">
                Zapomnij o podatkach, zostaw to nam, a my stawimy czoła wszelkim wyzwaniom.
              </p>
            </div>

            <div className="bg-burgundy-800 text-white rounded-xl p-6 text-center">
              <Shield className="w-10 h-10 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Pełen profesjonalizm</h3>
              <p className="text-sm text-white/90">
                Gwarantujemy profesjonalną obsługę w zakresie wypełniania wszelkich dokumentów.
              </p>
            </div>

            <div className="bg-burgundy-800 text-white rounded-xl p-6 text-center">
              <TrendingUp className="w-10 h-10 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Zawsze na bieżąco</h3>
              <p className="text-sm text-white/90">
                Stale zdobywamy wiedzę, by na bieżąco podążać za zmieniającymi się przepisami.
              </p>
            </div>

            <div className="bg-burgundy-800 text-white rounded-xl p-6 text-center">
              <Users className="w-10 h-10 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Dbamy o każdego klienta</h3>
              <p className="text-sm text-white/90">
                Do każdego klienta podchodzimy indywidualnie, działamy skutecznie.
              </p>
            </div>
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
                defaultValue={params.slug}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
              >
                <option value="kadry-i-place">Kadry i Płace</option>
                <option value="ksiegi-rachunkowe">Księgi rachunkowe</option>
                <option value="ksiegi-podatkowe">Księgi podatkowe</option>
                <option value="outsourcing-uslug-ksiegowych">Outsourcing rachunkowości</option>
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
