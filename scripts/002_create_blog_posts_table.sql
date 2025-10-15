-- Create blog_posts table for SEO content
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image TEXT,
  author_name TEXT DEFAULT 'Taxoria',
  author_avatar TEXT,
  category TEXT,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  meta_title TEXT,
  meta_description TEXT,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(is_published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);

-- Enable Row Level Security
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read published posts
CREATE POLICY "Anyone can view published posts"
  ON blog_posts
  FOR SELECT
  USING (is_published = true);

-- Policy: Authenticated users can manage posts (for admin panel)
CREATE POLICY "Authenticated users can manage posts"
  ON blog_posts
  FOR ALL
  USING (auth.role() = 'authenticated');

-- Insert sample blog posts for SEO
INSERT INTO blog_posts (slug, title, excerpt, content, category, tags, is_published, published_at, meta_title, meta_description) VALUES
(
  'jak-wybrac-biuro-rachunkowe',
  'Jak wybrać biuro rachunkowe? Praktyczny poradnik',
  'Wybór odpowiedniego biura rachunkowego to kluczowa decyzja dla każdego przedsiębiorcy. Sprawdź, na co zwrócić uwagę.',
  '<h2>Dlaczego wybór biura rachunkowego jest tak ważny?</h2><p>Profesjonalna obsługa księgowa to fundament sprawnego funkcjonowania każdej firmy. Odpowiednie biuro rachunkowe nie tylko zadba o terminowe rozliczenia, ale również pomoże w optymalizacji podatkowej i rozwoju biznesu.</p><h2>Na co zwrócić uwagę przy wyborze?</h2><ul><li><strong>Doświadczenie i kwalifikacje</strong> - sprawdź, jak długo biuro działa na rynku i jakie posiada certyfikaty</li><li><strong>Zakres usług</strong> - upewnij się, że biuro oferuje wszystkie potrzebne Ci usługi</li><li><strong>Dostępność i komunikacja</strong> - ważny jest łatwy kontakt i szybka reakcja na pytania</li><li><strong>Nowoczesne narzędzia</strong> - elektroniczna wymiana dokumentów i dostęp online to standard</li><li><strong>Referencje</strong> - poproś o opinie innych klientów</li></ul><h2>Taxoria - Twój partner w księgowości</h2><p>W Taxoria łączymy tradycyjne wartości z nowoczesnymi rozwiązaniami. Oferujemy kompleksową obsługę księgową dostosowaną do potrzeb Twojej firmy.</p>',
  'Poradniki',
  ARRAY['biuro rachunkowe', 'księgowość', 'poradnik', 'przedsiębiorcy'],
  true,
  NOW() - INTERVAL '7 days',
  'Jak wybrać biuro rachunkowe? Praktyczny poradnik 2025',
  'Kompleksowy poradnik jak wybrać najlepsze biuro rachunkowe dla Twojej firmy. Sprawdź kluczowe kryteria wyboru i uniknij błędów.'
),
(
  'ksiegowosc-online-vs-tradycyjna',
  'Księgowość online vs tradycyjna - co wybrać?',
  'Porównanie księgowości online i tradycyjnej. Poznaj zalety i wady obu rozwiązań.',
  '<h2>Księgowość tradycyjna</h2><p>Tradycyjna obsługa księgowa opiera się na bezpośrednim kontakcie z księgowym i fizycznej wymianie dokumentów. To sprawdzone rozwiązanie, które nadal cieszy się popularnością.</p><h3>Zalety:</h3><ul><li>Bezpośredni kontakt z księgowym</li><li>Sprawdzone procedury</li><li>Brak konieczności korzystania z technologii</li></ul><h2>Księgowość online</h2><p>Nowoczesne biura rachunkowe oferują pełną obsługę online - od wymiany dokumentów po dostęp do raportów finansowych.</p><h3>Zalety:</h3><ul><li>Dostęp do dokumentów 24/7</li><li>Szybsza wymiana informacji</li><li>Oszczędność czasu</li><li>Ekologiczne rozwiązanie</li></ul><h2>Najlepsze rozwiązanie</h2><p>W Taxoria oferujemy hybrydowe podejście - łączymy zalety obu metod. Możesz korzystać z wygodnej platformy online, ale zawsze masz dostęp do bezpośredniego kontaktu z księgowym.</p>',
  'Technologia',
  ARRAY['księgowość online', 'digitalizacja', 'nowoczesna księgowość'],
  true,
  NOW() - INTERVAL '14 days',
  'Księgowość online vs tradycyjna - porównanie 2025',
  'Sprawdź różnice między księgowością online a tradycyjną. Dowiedz się, które rozwiązanie będzie najlepsze dla Twojej firmy.'
),
(
  'optymalizacja-podatkowa-dla-firm',
  'Optymalizacja podatkowa dla małych i średnich firm',
  'Legalne sposoby na zmniejszenie obciążeń podatkowych w Twojej firmie.',
  '<h2>Czym jest optymalizacja podatkowa?</h2><p>Optymalizacja podatkowa to legalne działania mające na celu zmniejszenie obciążeń podatkowych firmy. Nie jest to unikanie podatków, ale mądre wykorzystanie dostępnych ulg i odliczeń.</p><h2>Popularne metody optymalizacji</h2><h3>1. Wybór odpowiedniej formy opodatkowania</h3><p>Prawidłowy wybór między podatkiem liniowym, skalą podatkową czy ryczałtem może znacząco wpłynąć na wysokość zobowiązań.</p><h3>2. Wykorzystanie ulg podatkowych</h3><ul><li>Ulga na badania i rozwój (B+R)</li><li>Ulga na innowacje</li><li>Ulga na robotyzację</li><li>Ulga na złe długi</li></ul><h3>3. Optymalizacja kosztów uzyskania przychodu</h3><p>Prawidłowe dokumentowanie i klasyfikowanie wydatków firmowych pozwala na maksymalne wykorzystanie kosztów podatkowych.</p><h2>Skorzystaj z pomocy ekspertów</h2><p>Optymalizacja podatkowa wymaga wiedzy i doświadczenia. Zespół Taxoria pomoże Ci znaleźć najlepsze rozwiązania dla Twojej firmy.</p>',
  'Podatki',
  ARRAY['optymalizacja podatkowa', 'podatki', 'ulgi podatkowe', 'oszczędności'],
  true,
  NOW() - INTERVAL '21 days',
  'Optymalizacja podatkowa dla firm - praktyczny przewodnik',
  'Poznaj legalne sposoby na zmniejszenie podatków w firmie. Ulgi, odliczenia i najlepsze praktyki optymalizacji podatkowej.'
)
ON CONFLICT (slug) DO NOTHING;
