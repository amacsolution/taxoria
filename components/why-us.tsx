import { CheckCircle2 } from "lucide-react"

export function WhyUs() {
  const benefits = [
    "Wieloletnie doświadczenie w branży księgowej",
    "Indywidualne podejście do każdego klienta",
    "Nowoczesne narzędzia i oprogramowanie",
    "Terminowość i rzetelność w działaniu",
    "Stały kontakt i wsparcie",
    "Konkurencyjne ceny usług",
    "Bezpieczeństwo i poufność danych",
    "Profesjonalny zespół specjalistów",
  ]

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
              Dlaczego warto wybrać Taxorię?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Jesteśmy biurem rachunkowym, które łączy tradycyjne wartości z nowoczesnymi rozwiązaniami. Nasi klienci
              cenią nas za profesjonalizm, rzetelność i indywidualne podejście.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <img src="/modern-accounting-office-interior-with-computers.jpg" alt="Biuro Taxoria" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl max-w-xs">
              <div className="text-3xl font-bold mb-1">15+</div>
              <div className="text-sm">lat doświadczenia w obsłudze firm</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
