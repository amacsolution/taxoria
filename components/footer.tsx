import Link from "next/link"
import { Facebook, Linkedin, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    "O firmie": [
      { label: "O nas", href: "/o-nas" },
      { label: "Oferta", href: "/oferta" },
      { label: "Kontakt", href: "/kontakt" },
    ],
    Usługi: [
      { label: "Księgi rachunkowe", href: "/oferta/ksiegi-rachunkowe" },
      { label: "Kadry i płace", href: "/oferta/kadry-i-place" },
      { label: "Księgi podatkowe", href: "/oferta/ksiegi-podatkowe" },
      { label: "Outsourcing", href: "/oferta/outsourcing-uslug-ksiegowych" },
    ],
    Informacje: [
      { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
      { label: "Regulamin", href: "/regulamin" },
      { label: "Kariera", href: "/kariera" },
    ],
  }

  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-serif font-bold">
                ta<span className="text-primary">X</span>oria
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed max-w-sm">
              Profesjonalne biuro rachunkowe łączące tradycyjność z nowoczesnością. Kompleksowa obsługa księgowa dla
              Twojej firmy.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-primary" />
              </a>
              <a
                href="mailto:kontakt@taxoria.pl"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {currentYear} Taxoria. Wszelkie prawa zastrzeżone.</p>
            <p className="text-sm text-muted-foreground">Biuro rachunkowe - Taxoria</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
