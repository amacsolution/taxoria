import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, Users, FileText, TrendingUp, Building, ClipboardCheck } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Calculator,
      title: "Księgowość pełna",
      description:
        "Kompleksowa obsługa księgowa Twojej firmy. Prowadzenie ksiąg rachunkowych zgodnie z obowiązującymi przepisami.",
    },
    {
      icon: Users,
      title: "Kadry i płace",
      description:
        "Profesjonalna obsługa kadrowo-płacowa. Naliczanie wynagrodzeń, ZUS, deklaracje podatkowe pracowników.",
    },
    {
      icon: FileText,
      title: "Księga przychodów i rozchodów",
      description: "Prowadzenie uproszczonej formy księgowości dla małych i średnich przedsiębiorstw.",
    },
    {
      icon: TrendingUp,
      title: "Doradztwo podatkowe",
      description: "Profesjonalne doradztwo w zakresie optymalizacji podatkowej i planowania finansowego.",
    },
    {
      icon: Building,
      title: "Zakładanie firm",
      description: "Pomoc w rejestracji działalności gospodarczej i wybór optymalnej formy prawnej.",
    },
    {
      icon: ClipboardCheck,
      title: "Rozliczenia VAT",
      description: "Przygotowanie i składanie deklaracji VAT. Obsługa JPK_VAT i innych plików JPK.",
    },
  ]

  return (
    <section id="oferta" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">Nasza oferta</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Oferujemy kompleksowe usługi księgowe dostosowane do potrzeb Twojej firmy. Niezależnie od wielkości
            przedsiębiorstwa, zapewnimy profesjonalną obsługę.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
