import { Award, Users, TrendingUp, Shield } from "lucide-react"

export function About() {
  const stats = [
    { icon: Users, value: "500+", label: "Zadowolonych klientów" },
    { icon: Award, value: "15+", label: "Lat doświadczenia" },
    { icon: TrendingUp, value: "98%", label: "Wskaźnik retencji" },
    { icon: Shield, value: "100%", label: "Bezpieczeństwo danych" },
  ]

  return (
    <section id="o-nas" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">Biuro rachunkowe</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Taxoria to profesjonalne biuro rachunkowe, które od lat wspiera przedsiębiorców w prowadzeniu księgowości.
            Łączymy wieloletnie doświadczenie z nowoczesnymi narzędziami, aby zapewnić Ci najwyższą jakość usług.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-card rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
