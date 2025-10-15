import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kontakt - Biuro rachunkowe Taxoria | Zielona Góra",
  description:
    "Skontaktuj się z biurem rachunkowym Taxoria w Zielonej Górze. Telefon, email, adres i godziny otwarcia. Umów się na bezpłatną konsultację.",
  keywords: "kontakt, biuro rachunkowe Zielona Góra, adres, telefon, email, konsultacja księgowa",
}

export default function KontaktPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/90 to-burgundy-700/90 z-10" />
        <Image src="/modern-office-contact-reception.jpg" alt="Kontakt z Taxoria" fill className="object-cover" priority />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Skontaktuj się z nami</h1>
          <p className="text-xl text-white/90">Jesteśmy do Twojej dyspozycji</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            <div className="bg-white p-6 rounded-xl border-2 border-burgundy-100 text-center">
              <div className="w-12 h-12 bg-burgundy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-burgundy-700" />
              </div>
              <h3 className="font-bold text-burgundy-900 mb-2">Adres</h3>
              <p className="text-sm text-muted-foreground">
                ul. Przykładowa 123
                <br />
                65-001 Zielona Góra
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border-2 border-burgundy-100 text-center">
              <div className="w-12 h-12 bg-burgundy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-burgundy-700" />
              </div>
              <h3 className="font-bold text-burgundy-900 mb-2">Telefon</h3>
              <p className="text-sm text-muted-foreground">
                <a href="tel:+48123456789" className="hover:text-burgundy-700 transition-colors">
                  +48 123 456 789
                </a>
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border-2 border-burgundy-100 text-center">
              <div className="w-12 h-12 bg-burgundy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-burgundy-700" />
              </div>
              <h3 className="font-bold text-burgundy-900 mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:kontakt@taxoria.pl" className="hover:text-burgundy-700 transition-colors">
                  kontakt@taxoria.pl
                </a>
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border-2 border-burgundy-100 text-center">
              <div className="w-12 h-12 bg-burgundy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-burgundy-700" />
              </div>
              <h3 className="font-bold text-burgundy-900 mb-2">Godziny otwarcia</h3>
              <p className="text-sm text-muted-foreground">
                Pn-Pt: 8:00 - 16:00
                <br />
                Sb-Nd: Zamknięte
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-burgundy-900 mb-6">Wyślij wiadomość</h2>
              <p className="text-muted-foreground mb-8">
                Wypełnij formularz, a my skontaktujemy się z Tobą w ciągu 24 godzin.
              </p>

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
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Temat
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Wiadomość *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-burgundy-700 resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-burgundy-700 hover:bg-burgundy-800">
                  Wyślij wiadomość
                </Button>
              </form>
            </div>

            {/* Map and Additional Info */}
            <div>
              <h2 className="text-3xl font-bold text-burgundy-900 mb-6">Znajdź nas</h2>

              <div className="bg-muted rounded-xl overflow-hidden mb-6 h-[400px] flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-burgundy-700 mx-auto mb-4" />
                  <p className="text-muted-foreground">Mapa Google zostanie dodana po wdrożeniu</p>
                </div>
              </div>

              <div className="bg-burgundy-900 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Umów się na bezpłatną konsultację</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Zapraszamy do kontaktu telefonicznego lub mailowego. Chętnie odpowiemy na wszystkie pytania i pomożemy
                  dobrać odpowiednie usługi dla Twojej firmy.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5" />
                    <a href="tel:+48123456789" className="hover:underline">
                      +48 123 456 789
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5" />
                    <a href="mailto:kontakt@taxoria.pl" className="hover:underline">
                      kontakt@taxoria.pl
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
