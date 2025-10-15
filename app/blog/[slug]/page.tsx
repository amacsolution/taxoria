import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowLeft, Tag } from "lucide-react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function generateStaticParams() {
  const supabase = await getSupabaseServerClient()
  const { data: posts } = await supabase.from("blog_posts").select("slug").eq("is_published", true)

  return (
    posts?.map((post) => ({
      slug: post.slug,
    })) || []
  )
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = await getSupabaseServerClient()
  const { data: post } = await supabase.from("blog_posts").select("*").eq("slug", params.slug).single()

  if (!post) {
    return {
      title: "Wpis nie znaleziony | Taxoria",
    }
  }

  return {
    title: post.meta_title || `${post.title} | Blog Taxoria`,
    description: post.meta_description || post.excerpt,
    keywords: post.tags?.join(", "),
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      type: "article",
      publishedTime: post.published_at || undefined,
      authors: [post.author_name],
      images: post.featured_image ? [post.featured_image] : [],
    },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const supabase = await getSupabaseServerClient()
  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", params.slug)
    .eq("is_published", true)
    .single()

  if (!post) {
    notFound()
  }

  // Get related posts from the same category
  const { data: relatedPosts } = await supabase
    .from("blog_posts")
    .select("slug, title, excerpt, featured_image, published_at")
    .eq("is_published", true)
    .eq("category", post.category || "")
    .neq("slug", params.slug)
    .order("published_at", { ascending: false })
    .limit(3)

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      {post.featured_image && (
        <section className="relative h-[500px] flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
          <Image
            src={post.featured_image || "/placeholder.svg"}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20 container mx-auto px-4 pb-12">
            <div className="max-w-4xl">
              {post.category && <Badge className="mb-4 bg-burgundy-700 hover:bg-burgundy-800">{post.category}</Badge>}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">{post.title}</h1>
              <div className="flex items-center gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{post.author_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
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
            </div>
          </div>
        </section>
      )}

      {/* Back Button */}
      <section className="py-6 bg-background border-b">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="text-burgundy-700 hover:text-burgundy-800">
            <Link href="/blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do bloga
            </Link>
          </Button>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {!post.featured_image && (
            <div className="mb-8">
              {post.category && <Badge className="mb-4 bg-burgundy-700 hover:bg-burgundy-800">{post.category}</Badge>}
              <h1 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4 text-balance">{post.title}</h1>
              <div className="flex items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{post.author_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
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
            </div>
          )}

          <div className="prose prose-lg max-w-none prose-headings:text-burgundy-900 prose-a:text-burgundy-700 prose-strong:text-burgundy-900">
            <p className="text-xl text-foreground/90 leading-relaxed mb-8">{post.excerpt}</p>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t">
              <div className="flex items-center gap-3 flex-wrap">
                <Tag className="w-5 h-5 text-burgundy-700" />
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="border-burgundy-700 text-burgundy-700">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-bold text-burgundy-900 mb-8">Powiązane artykuły</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {relatedPost.featured_image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={relatedPost.featured_image || "/placeholder.svg"}
                        alt={relatedPost.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-burgundy-900 group-hover:text-burgundy-700 transition-colors mb-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{relatedPost.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
