import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Blog - Porady księgowe i podatkowe | Biuro rachunkowe Taxoria",
  description:
    "Praktyczne porady księgowe, informacje o zmianach w przepisach podatkowych i wskazówki dla przedsiębiorców. Blog biura rachunkowego Taxoria.",
  keywords: "blog księgowy, porady podatkowe, księgowość, podatki, przepisy podatkowe, przedsiębiorcy",
}

export default async function BlogPage() {
  const supabase = await getSupabaseServerClient()
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false })

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/90 to-burgundy-700/90 z-10" />
        <Image src="/modern-office-desk-with-laptop-and-documents.jpg" alt="Blog księgowy" fill className="object-cover" priority />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Blog księgowy</h1>
          <p className="text-xl text-white/90">Praktyczne porady i aktualne informacje dla przedsiębiorców</p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          {posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Card key={post.slug} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                  {post.featured_image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={post.featured_image || "/placeholder.svg"}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <CardHeader className="flex-grow">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      {post.category && (
                        <Badge variant="secondary" className="bg-burgundy-100 text-burgundy-700">
                          {post.category}
                        </Badge>
                      )}
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <time dateTime={post.published_at || ""}>
                          {post.published_at
                            ? new Date(post.published_at).toLocaleDateString("pl-PL", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })
                            : ""}
                        </time>
                      </div>
                    </div>
                    <CardTitle className="text-xl text-burgundy-900 hover:text-burgundy-700 transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </CardTitle>
                    <CardDescription className="text-base line-clamp-3">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>{post.author_name}</span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-burgundy-700 hover:text-burgundy-800 font-medium flex items-center gap-1 text-sm"
                      >
                        Czytaj więcej
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">Wkrótce pojawią się nowe wpisy na blogu.</p>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      {posts && posts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold text-burgundy-900 mb-8 text-center">Kategorie</h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {Array.from(new Set(posts.map((post) => post.category).filter(Boolean))).map((category) => (
                <Badge
                  key={category}
                  variant="outline"
                  className="text-base px-4 py-2 border-burgundy-700 text-burgundy-700"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
