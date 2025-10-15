import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, TrendingUp, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "O nas - Biuro rachunkowe Taxoria | Zielona Góra",
  description:
    "Poznaj zespół Taxoria - doświadczonych księgowych z Zielonej Góry. Świadczymy profesjonalne usługi księgowe dla firm i osób prywatnych.",
  keywords: "biuro rachunkowe Zielona Góra, księgowość, o nas, zespół księgowy",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/90 to-burgundy-700/90 z-10" />
        <Image src="/professional-accounting-office-team-working.jpg" alt="Zespół Taxoria" fill className="object-cover" priority />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Kilka słów o nas</h1>
          <p className="text-xl text-white/90">Łączymy tradycyjność z nowoczesnością</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <div className="text-center">
              <div className="relative w-64 h-80 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image src="/professional-woman-accountant-portrait.jpg" alt="Dorota Maciejowska" fill className="object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-burgundy-900 mb-2">Dorota Maciejowska</h3>
              <p className="text-muted-foreground">Główna Księgowa</p>
            </div>
            <div className="text-center">
              <div className="relative w-64 h-80 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image src="/professional-man-accountant-portrait.jpg" alt="Tomasz Maciejowski" fill className="object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-burgundy-900 mb-2">Tomasz Maciejowski</h3>
              <p className="text-muted-foreground">Współwłaściciel</p>
            </div>
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="bg-burgundy-700 hover:bg-burgundy-800">
              <Link href="/kariera">Dołącz do nas!</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-burgundy-900 mb-8 text-center">Ogólnie rzecz biorąc...</h2>

          <div className="prose prose-lg max-w-none space-y-6 text-foreground/90">
            <p className="text-lg leading-relaxed">
              <strong>
                Biuro rachunkowe – Taxoria, świadczy usługi księgowe na terenie Zielonej Góry i nie tylko…
              </strong>
            </p>

            <p className="leading-relaxed">
              Swoją ofertę kierujemy do przedsiębiorstw i osób prywatnych, zapewniając klientom pełne i kompleksowe
              działania.
            </p>

            <p className="leading-relaxed">
              Fundamentem naszych usług jest prowadzenie księgowości. Jednak biorąc pod uwagę zmieniające się w szybkim
              tempie potrzeby rynku, nie ograniczamy się do biernego księgowania.
            </p>

            <p className="leading-relaxed">
              Młodym przedsiębiorcom pomagamy stawiać pierwsze kroki, długoletnim przedsiębiorcom wskazujemy najlepsze
              drogi rozwoju firmy.
            </p>

            <p className="leading-relaxed">
              Gwarantujemy profesjonalną obsługę w zakresie wypełniania wszelkich niezbędnych dokumentów, oferujemy
              wsparcie oraz pełen profesjonalizm.
            </p>

            <p className="leading-relaxed">
              Stale zdobywamy wiedzę, by na bieżąco podążać za zmieniającymi się przepisami.
            </p>

            <ul className="space-y-3 my-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-burgundy-700 flex-shrink-0 mt-1" />
                <span>Świadczone przez nas usługi księgowe są objęte ubezpieczeniem OC</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-burgundy-700 flex-shrink-0 mt-1" />
                <span>
                  Gwarantujemy bezpieczeństwo danych Klienta zgodnie z RODO i z przepisami o ochronie danych osobowych
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-burgundy-700 flex-shrink-0 mt-1" />
                <span>
                  Jesteśmy ambitni i otwarci na współpracę. Zapewniamy najwyższą jakość oferowanych przez nas usług i
                  dbamy o stały kontakt z naszym Klientem
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Button asChild size="lg" className="bg-burgundy-700 hover:bg-burgundy-800">
              <Link href="/#contact">Sprawdź swoją ofertę</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-burgundy-700 text-burgundy-700 hover:bg-burgundy-50 bg-transparent"
            >
              <Link href="/kontakt">Skontaktuj się z nami</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-burgundy-900 mb-12 text-center">Co nas cechuje?</h2>

          <div className="bg-burgundy-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto mb-12">
            <h3 className="text-2xl font-bold mb-6">Kancelaria C.I.K</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Zarejestrowana w Krajowym Rejestrze Sądowym pod numerem KRS 0001137821</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Wpisana do rejestru CEIDG pod numerem NIP 9731486027</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Posiadamy ubezpieczenie OC</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Działamy zgodnie z RODO i przepisami o ochronie danych</span>
              </li>
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-burgundy-800 text-white rounded-xl p-8 text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Zawsze na bieżąco</h3>
              <p className="text-white/90 leading-relaxed">
                Stale zdobywamy wiedzę, by na bieżąco podążać za zmieniającymi się przepisami.
              </p>
            </div>

            <div className="bg-burgundy-800 text-white rounded-xl p-8 text-center">
              <Users className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Dbamy o każdego klienta</h3>
              <p className="text-white/90 leading-relaxed">
                Do każdego klienta podchodzimy indywidualnie, działamy skutecznie aby przynieść Twojej firmie same
                korzyści.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-burgundy-700 hover:bg-burgundy-800">
              <Link href="/oferta">Sprawdź inne oferty</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-burgundy-900 mb-8 text-center">Sprawdź swoją ofertę</h2>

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
