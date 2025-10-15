"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { LogOut, Home } from "lucide-react"

export function AdminHeader() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-xl font-bold text-burgundy-900">
            taXoria Admin
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/admin/services" className="text-sm font-medium hover:text-burgundy-700 transition-colors">
              Usługi
            </Link>
            <Link href="/admin/blog" className="text-sm font-medium hover:text-burgundy-700 transition-colors">
              Blog
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Strona główna
            </Link>
          </Button>
          <Button onClick={handleLogout} variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
            <LogOut className="w-4 h-4 mr-2" />
            Wyloguj
          </Button>
        </div>
      </div>
    </header>
  )
}
