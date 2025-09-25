-- Enable UUID generator (Supabase عادة مفعّل، نحطها احتياطًا)
create extension if not exists "pgcrypto";

-- Table
create table if not exists portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_fr text not null,
  description_ar text not null,
  description_fr text not null,
  image_url text not null,
  technologies text[] not null default '{}',
  github_url text,
  live_url text,
  category text not null default 'web',
  featured boolean not null default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- updated_at trigger
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end; $$;

drop trigger if exists trg_set_updated_at on portfolio_projects;
create trigger trg_set_updated_at
before update on portfolio_projects
for each row execute procedure set_updated_at();

-- Indexes
create index if not exists idx_portfolio_projects_category
  on portfolio_projects(category);
create index if not exists idx_portfolio_projects_featured
  on portfolio_projects(featured);
create index if not exists idx_portfolio_projects_created_at
  on portfolio_projects(created_at desc);

-- RLS
alter table portfolio_projects enable row level security;

-- Public read
drop policy if exists "Allow public read access" on portfolio_projects;
create policy "Allow public read access"
on portfolio_projects for select
using (true);

-- Authenticated users: insert/update/delete
drop policy if exists "Allow authenticated users insert" on portfolio_projects;
create policy "Allow authenticated users insert"
on portfolio_projects for insert
to authenticated
with check (true);

drop policy if exists "Allow authenticated users update" on portfolio_projects;
create policy "Allow authenticated users update"
on portfolio_projects for update
to authenticated
using (true)
with check (true);

drop policy if exists "Allow authenticated users delete" on portfolio_projects;
create policy "Allow authenticated users delete"
on portfolio_projects for delete
to authenticated
using (true);

-- Seed data (تأكّد أنك وضعت الصور في public/images/projects/)
-- book-rating.jpg, apartment-rental.jpg, nina-carducci.jpg, sophie-architect.jpg, booki-travel.jpg
insert into portfolio_projects
(title_ar, title_fr, description_ar, description_fr, image_url, technologies, github_url, live_url, category, featured)
values
-- 6) قطرة
(
  'قطرة – جمعية خيرية لمساعدة المحتاجين',
  'Qatra – Association caritative pour aider les nécessiteux',
  'منصّة تبرعات لإطلاق الحملات، تتبّع التبرعات، ولوحة شفافية للمحاسبة.',
  'Plateforme de dons pour lancer des campagnes, suivi des dons et tableau de transparence.',
  '/images/projects/katra.png',
  array['Next.js','React','TailwindCSS','Supabase','Stripe'],
  'https://github.com/username/qatra',
  'https://katra.vercel.app/',
  'fullstack',
  false
),
-- 8) مجلة 8 كانون للأطفال
(
  'مجلة 8 كانون للأطفال',
  'Magazine 8 Kanoun (enfants)',
  'موقع للمجلة يتضمن قصص وأنشطة وتعليم تفاعلي مع تحميل الأعداد PDF ودعم لغتين.',
  'Site du magazine avec histoires, activités, apprentissage interactif, PDFs et support bilingue.',
  '/images/projects/mgz.png',
  array['Next.js','MDX','i18n','TailwindCSS','Vercel'],
  'https://github.com/Omar086-star/kedsMag',
  'https://mgz-kanoon.org/',
  'web',
  true
),
-- 9) ديرالعز
(
  'ديرالعز – منصة جمع التبرعات',
  'Deir Al-Ezz – Plateforme de collecte de dons',
  'منصّة حملات تبرع مع مؤشرات تقدم، إيصالات تلقائية، ولوحة إدارة للحملات.',
  'Plateforme de campagnes de dons avec barres de progression, reçus automatiques et admin.',
  '/images/projects/deer.png',
  array['React','Node.js','Express','MongoDB','Stripe'],
  'https://github.com/username/deir-al-azz',
  'https://deer-alezz.com',
  'fullstack',
  false
),
-- 10) شام
(
  'شام – مطعم سوري بألذ النكهات',
  'Sham – Restaurant syrien',
  'موقع مطعم مع قائمة تفاعلية، حجز طاولات، ونظام طلبات بسيط.',
  'Site du restaurant avec menu interactif, réservation de tables et commandes simples.',
  '/images/projects/sham.png',
  array['Next.js','Prisma','PostgreSQL','TailwindCSS','Auth'],
  'https://github.com/username/sham-restaurant',
  'https://v0-syrian-restaurant-website.vercel.app/',
  'web',
  false
),
-- 11) تصاميمنا
(
  'تصاميمنا – موقع هندسي للتصاميم العمرانية',
  'Tassamimna – Bureau d’ingénierie & architecture',
  'معرض مشاريع، استعراض نماذج ثلاثية الأبعاد، ونماذج طلب عروض هندسية.',
  'Galerie de projets, visualisation 3D et formulaires de demande de devis.',
  '/images/projects/tassa.png',
  array['Next.js','Three.js','TailwindCSS','CMS','Vercel'],
  'https://github.com/username/tassamimna',
  'https://v0-engineering-company-website-six.vercel.app/',
  'design',
  false
),
-- 12) عين المستثمر
(
  'عين المستثمر – استشارات استثمارية ومالية',
  'Ayn Al-Mustathmir – Conseil en investissement & finance',
  'موقع مقالات وأدوات حاسبة مالية مع حجز جلسات استشارة وجدولة.',
  'Site d’articles, calculateurs financiers et prise de rendez-vous pour conseils.',
  '/images/projects/eyes.png',
  array['Next.js','Chart.js','Supabase','Auth','Calendly'],
  'https://github.com/username/ayn-almustathmir',
  'https://investoreye-sy.com/',
  'web',
  false
),



(
  'موقع تقييم الكتب',
  'Site de notation de livres',
  'تطوير الواجهة الخلفية لموقع تقييم الكتب مع إدارة الكتب والتقييمات باستخدام Express وMongoDB',
  'Développement du back-end d''un site de notation de livres avec gestion des livres et des notes en utilisant Express et MongoDB',
  '/images/projects/sham.png',
  array['Node.js','Express','MongoDB','Mongoose','JWT'],
  'https://github.com/username/book-rating-backend',
  'https://book-rating-api.vercel.app',
  'backend',
  true
),
(
  'تطبيق تأجير الشقق',
  'Application de location d''appartements',
  'تطوير واجهة أمامية لتطبيق تأجير الشقق باستخدام React وReact Router مع تصميم متجاوب',
  'Développement front-end d''une application de location d''appartements avec React et React Router, design responsive',
  '/images/projects/kasa.png',
  array['React','React Router','Vite','CSS3','JavaScript'],
  'https://github.com/username/apartment-rental-app',
  'https://apartment-rental.vercel.app',
  'frontend',
  true
),
(
  'تحسين موقع المصورة نينا',
  'Optimisation site Nina Carducci',
  'تحسين الأداء وتحسين محركات البحث لموقع المصورة نينا كاردوتشي مع تحسين إمكانية الوصول',
  'Optimisation des performances et SEO du site de Nina Carducci photographe avec amélioration de l''accessibilité',
  '/images/projects/nina-carducci.png',
  array['HTML5','CSS3','JavaScript','SEO','Performance'],
  'https://github.com/username/nina-carducci-optimized',
  'https://nina-carducci-optimized.vercel.app',
  'optimization',
  false
),
(
  'موقع المهندسة المعمارية',
  'Site architecte d''intérieur Sophie',
  'تطوير موقع ديناميكي للمهندسة المعمارية صوفي باستخدام JavaScript والتواصل مع API',
  'Développement d''un site web dynamique pour l''architecte d''intérieur Sophie en JavaScript avec communication API',
  '/images/projects/sophie-architect.png',
  array['JavaScript','HTML5','CSS3','API','DOM'],
  'https://github.com/username/sophie-architect-site',
  'https://sophie-architect.vercel.app',
  'web',
  false
),
(
  'موقع وكالة السفر',
  'Site agence de voyage Booki',
  'إنشاء صفحة رئيسية متجاوبة لوكالة السفر تسمح للمستخدمين بالعثور على أماكن الإقامة والأنشطة',
  'Création d''une page d''accueil responsive pour une agence de voyage permettant de trouver hébergements et activités',
  '/images/projects/booki.png',
  array['HTML5','CSS3','Responsive Design','Git'],
  'https://github.com/username/booki-travel-agency',
  'https://booki-travel.vercel.app',
  'web',
  false
);
