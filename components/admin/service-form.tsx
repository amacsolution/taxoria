"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Loader2, ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"
import type { Service } from "@/lib/types/database"

interface ServiceFormProps {
  service?: Service
}

export function ServiceForm({ service }: ServiceFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    slug: service?.slug || "",
    title: service?.title || "",
    short_description: service?.short_description || "",
    description: service?.description || "",
    icon: service?.icon || "",
    image_url: service?.image_url || "",
    order_index: service?.order_index || 0,
    is_active: service?.is_active ?? true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const supabase = getSupabaseBrowserClient()

      if (service) {
        // Update existing service
        const { error } = await supabase.from("services").update(formData).eq("id", service.id)

        if (error) throw error
      } else {
        // Create new service
        const { error } = await supabase.from("services").insert([formData])

        if (error) throw error
      }

      router.push("/admin/services")
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Wystąpił błąd podczas zapisywania")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!service) return
    if (!confirm("Czy na pewno chcesz usunąć tę usługę?")) return

    setLoading(true)
    try {
      const supabase = getSupabaseBrowserClient()
      const { error } = await supabase.from("services").delete().eq("id", service.id)

      if (error) throw error

      router.push("/admin/services")
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Wystąpił błąd podczas usuwania")
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">{error}</div>}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Tytuł *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
                disabled={loading}
                placeholder="kadry-i-place"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="short_description">Krótki opis *</Label>
            <Textarea
              id="short_description"
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
              required
              disabled={loading}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Pełny opis *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              disabled={loading}
              rows={8}
              placeholder="Możesz używać HTML"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="icon">Ikona</Label>
              <Input
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                disabled={loading}
                placeholder="Users, FileText, Calculator"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="order_index">Kolejność</Label>
              <Input
                id="order_index"
                type="number"
                value={formData.order_index}
                onChange={(e) => setFormData({ ...formData, order_index: Number.parseInt(e.target.value) })}
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image_url">URL obrazka</Label>
            <Input
              id="image_url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              disabled={loading}
              placeholder="/images/service.jpg"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              disabled={loading}
              className="w-4 h-4 rounded border-gray-300"
            />
            <Label htmlFor="is_active" className="cursor-pointer">
              Usługa aktywna
            </Label>
          </div>

          <div className="flex items-center justify-between pt-6 border-t">
            <Button type="button" asChild variant="ghost">
              <Link href="/admin/services">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anuluj
              </Link>
            </Button>

            <div className="flex items-center gap-2">
              {service && (
                <Button type="button" onClick={handleDelete} variant="destructive" disabled={loading}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Usuń
                </Button>
              )}
              <Button type="submit" className="bg-burgundy-700 hover:bg-burgundy-800" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Zapisywanie...
                  </>
                ) : (
                  "Zapisz"
                )}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
