export interface Service {
  id: string
  slug: string
  title: string
  short_description: string
  description: string
  icon?: string
  image_url?: string
  features?: string[]
  price_info?: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featured_image?: string
  author_name: string
  author_avatar?: string
  category?: string
  tags: string[]
  meta_title?: string
  meta_description?: string
  is_published: boolean
  published_at?: string
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: string
  email: string
  full_name?: string
  role: "admin" | "editor"
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}
