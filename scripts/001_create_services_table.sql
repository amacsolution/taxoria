-- Create services table for accounting office offerings
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  image_url TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  price_info TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active);
CREATE INDEX IF NOT EXISTS idx_services_order ON services(order_index);

-- Enable Row Level Security
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read active services
CREATE POLICY "Anyone can view active services"
  ON services
  FOR SELECT
  USING (is_active = true);

-- Policy: Authenticated users can manage services (for admin panel)
CREATE POLICY "Authenticated users can manage services"
  ON services
  FOR ALL
  USING (auth.role() = 'authenticated');

-- Insert initial services data
INSERT INTO services (slug, title, short_description, description, icon, order_index) VALUES
(
  'kadry-i-place',
  'Kadry i płace',
  'Kompleksowa obsługa kadrowo-płacowa dla Twojej firmy',
  'Oferujemy pełną obsługę kadrowo-płacową, która obejmuje prowadzenie akt osobowych, naliczanie wynagrodzeń, sporządzanie deklaracji ZUS i US, oraz obsługę umów o pracę i umów cywilnoprawnych.',
  'Users',
  1
),
(
  'ksiegi-podatkowe',
  'Księgi podatkowe',
  'Profesjonalne prowadzenie ksiąg podatkowych',
  'Prowadzimy księgi przychodów i rozchodów oraz ewidencję ryczałtową. Zapewniamy terminowe rozliczenia podatkowe, optymalizację obciążeń podatkowych oraz pełne wsparcie w kontaktach z urzędami skarbowymi.',
  'FileText',
  2
),
(
  'ksiegi-rachunkowe',
  'Księgi rachunkowe',
  'Pełna księgowość dla średnich i dużych firm',
  'Oferujemy kompleksowe prowadzenie ksiąg rachunkowych zgodnie z ustawą o rachunkowości. Sporządzamy sprawozdania finansowe, bilanse, rachunki zysków i strat oraz przeprowadzamy analizy finansowe.',
  'BookOpen',
  3
),
(
  'outsourcing-uslug-ksiegowych',
  'Outsourcing usług księgowych',
  'Kompleksowy outsourcing działu księgowości',
  'Przejmujemy na siebie pełną odpowiedzialność za księgowość Twojej firmy. Oferujemy elastyczne rozwiązania dostosowane do specyfiki Twojego biznesu, zapewniając profesjonalną obsługę i oszczędność kosztów.',
  'Building2',
  4
)
ON CONFLICT (slug) DO NOTHING;
