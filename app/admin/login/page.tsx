import { LoginForm } from "@/components/admin/login-form"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Logowanie do panelu administracyjnego | Taxoria",
  description: "Panel administracyjny biura rachunkowego Taxoria",
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side - Login Form */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-burgundy-900 mb-2">Panel administracyjny</h1>
            <p className="text-muted-foreground">Zaloguj się, aby zarządzać treścią</p>
          </div>

          <LoginForm />
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block relative">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/90 to-burgundy-700/90 z-10" />
        <Image
          src="/professional-accounting-office-team-working.jpg"
          alt="Taxoria - Biuro rachunkowe"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center p-12">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-4">taXoria</h2>
            <p className="text-xl">Biuro rachunkowe - Taxoria</p>
          </div>
        </div>
      </div>
    </div>
  )
}
