export interface Project {
  id: string
  title: {
    ar: string
    fr: string
  }
  description: {
    ar: string
    fr: string
  }
  image: string
  technologies: string[]
  category: "web" | "mobile" | "fullstack" | "design"
  demoUrl?: string
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "1",
    title: {
      ar: "موقع تقييم الكتب",
      fr: "Site de Notation de Livres",
    },
    description: {
      ar: "تطوير الواجهة الخلفية لموقع تقييم الكتب مع إدارة الكتب والتقييمات باستخدام Express وMongoDB",
      fr: "Développement back-end d'un site de notation de livres avec gestion des livres et notes, utilisant Express et MongoDB",
    },
    image: "/images/projects/OIP.webp",
    technologies: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    category: "fullstack",
    githubUrl: "https://github.com/Omar086-star/mon-vieux",
    featured: true,
  },
  {
    id: "2",
    title: {
      ar: "تطبيق تأجير الشقق",
      fr: "Application de Location d'Appartements",
    },
    description: {
      ar: "تطوير واجهة أمامية لتطبيق تأجير الشقق باستخدام React وReact Router مع تصميم متجاوب",
      fr: "Développement front-end d'une application de location d'appartements avec React et React Router, design responsive",
    },
    image: "/images/projects/kasa.png",
    technologies: ["React", "React Router", "Vite", "CSS3", "JSON"],
    category: "web",     githubUrl: "https://github.com/Omar086-star/kasa-p5",

    demoUrl: " https://venerable-lamington-723772.netlify.app/",
    featured: true,
  },
  {
    id: "3",
    title: {
      ar: "تحسين موقع المصورة نينا",
      fr: "Optimisation Site Nina Carducci",
    },
    description: {
      ar: "تحسين الأداء وتحسين محركات البحث لموقع المصورة نينا كاردوتشي مع تحسين الصور وإمكانية الوصول",
      fr: "Optimisation des performances et SEO du site de Nina Carducci, photographe, avec amélioration des images et accessibilité",
    },
    image: "/images/projects/nina-carducci.png",
    technologies: ["SEO", "Performance", "Accessibility", "Schema.org", "Wave"],
    category: "web",
    demoUrl: " https://omar086-star.github.io/nina-carducci/   ",
        githubUrl: " https://github.com/Omar086-star/nina-carducci",

    featured: true,
  },
  {
    id: "4",
    title: {
      ar: "موقع المهندسة المعمارية",
      fr: "Site Architecte d'Intérieur Sophie",
    },
    description: {
      ar: "تطوير موقع ديناميكي للمهندسة المعمارية صوفي مع إدارة المحتوى والتواصل مع API",
      fr: "Développement d'un site web dynamique pour l'architecte d'intérieur Sophie avec gestion de contenu et communication API",
    },
    image: "/images/projects/sophie-architect.png",
    technologies: ["JavaScript", "API", "DOM", "Modal", "GitHub"],
    category: "web",
    githubUrl: "hhttps://github.com/Omar086-star/cr-er-une-paje-dynamique-avec-java-script",
        demoUrl: "https://omar086-star.github.io/cr-er-une-paje-dynamique-avec-java-script/",

    featured: false,
  },
  {
    id: "5",
    title: {
      ar: "موقع وكالة السفر",
      fr: "Site Agence de Voyage Booki",
    },
    description: {
      ar: "إنشاء صفحة رئيسية متجاوبة لوكالة السفر للبحث عن أماكن الإقامة والأنشطة",
      fr: "Création d'une page d'accueil responsive pour agence de voyage permettant de trouver hébergements et activités",
    },
    image: "/images/projects/booki.png",
    technologies: ["HTML5", "CSS3", "Responsive Design", "Git", "GitHub"],
    category: "web",
    demoUrl: "https:///Omar086-star.github.io/booki",
    githubUrl: "hhttps://github.com/Omar086-star/booki",

    featured: false,
  },







// ... داخل projects: Project[] = [ ... الموجود ... ,
{
  id: "6",
  title: {
    ar: "قطرة – جمعية خيرية لمساعدة المحتاجين",
    fr: "Qatra – Association caritative pour aider les nécessiteux",
  },
  description: {
    ar: "منصّة تبرعات لإطلاق الحملات، تتبّع التبرعات، ولوحة شفافية للمحاسبة.",
    fr: "Plateforme de dons pour lancer des campagnes, suivi des dons et tableau de transparence.",
  },
  image: "/images/projects/katra.png",
  technologies: ["Next.js", "React", "TailwindCSS", "Supabase", "Stripe"],
  category: "fullstack",
  demoUrl: "https://katra.vercel.app/",
  githubUrl: "https://github.com/username/qatra",
  featured: false,
},
{
  id: "8",
  title: {
    ar: "مجلة 8 كانون للأطفال",
    fr: "Magazine 8 Kanoun (enfants)",
  },
  description: {
    ar: "موقع للمجلة يتضمن قصص وأنشطة وتعليم تفاعلي مع تحميل الأعداد PDF ودعم لغتين.",
    fr: "Site du magazine avec histoires, activités, apprentissage interactif, PDFs et support bilingue.",
  },
  image: "/images/projects/mgz.png",
  technologies: ["Next.js", "MDX", "i18n", "TailwindCSS", "Vercel"],
  category: "web",
  demoUrl: "https://mgz-kanoon.org/",
  githubUrl: "https://github.com/Omar086-star/kedsMag",
  featured: true,
},
{
  id: "9",
  title: {
    ar: "ديرالعز – منصة جمع التبرعات",
    fr: "Deir Al-Ezz – Plateforme de collecte de dons",
  },
  description: {
    ar: "منصّة حملات تبرع مع مؤشرات تقدم، إيصالات تلقائية، ولوحة إدارة للحملات.",
    fr: "Plateforme de campagnes de dons avec barres de progression, reçus automatiques et admin.",
  },
  image: "/images/projects/deer.png",
  technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
  category: "fullstack",
  demoUrl: "https://deer-alezz.com",
  githubUrl: "https://github.com/Omar086-star/deer-alezz",
  featured: false,
},
{
  id: "10",
  title: {
    ar: "شام – مطعم سوري بألذ النكهات",
    fr: "Sham – Restaurant syrien",
  },
  description: {
    ar: "موقع مطعم مع قائمة تفاعلية، حجز طاولات، ونظام طلبات بسيط.",
    fr: "Site du restaurant avec menu interactif, réservation de tables et commandes simples.",
  },
  image: "/images/projects/sham.png",
  technologies: ["Next.js", "Prisma", "PostgreSQL", "TailwindCSS", "Auth"],
  category: "web",
  demoUrl: "https://v0-syrian-restaurant-website.vercel.app/",
  githubUrl: "https://github.com/Omar086-start",
  featured: false,
},
{
  id: "11",
  title: {
    ar: "تصاميمنا – موقع هندسي للتصاميم العمرانية",
    fr: "Tassamimna – Bureau d’ingénierie & architecture",
  },
  description: {
    ar: "معرض مشاريع، استعراض نماذج ثلاثية الأبعاد، ونماذج طلب عروض هندسية.",
    fr: "Galerie de projets, visualisation 3D et formulaires de demande de devis.",
  },
  image: "/images/projects/tassa.png",
  technologies: ["Next.js", "Three.js", "TailwindCSS", "CMS", "Vercel"],
  category: "design",
  demoUrl: "https://v0-engineering-company-website-six.vercel.app/",
  githubUrl: "https://github.com/Omar086-star",
  featured: false,
},
{
  id: "12",
  title: {
    ar: "عين المستثمر – استشارات استثمارية ومالية",
    fr: "Ayn Al-Mustathmir – Conseil en investissement & finance",
  },
  description: {
    ar: "موقع مقالات وأدوات حاسبة مالية مع حجز جلسات استشارة وجدولة.",
    fr: "Site d’articles, calculateurs financiers et prise de rendez-vous pour conseils.",
  },
  image: "/images/projects/eyes.png",
  technologies: ["Next.js", "Chart.js", "Supabase", "Auth", "Calendly"],
  category: "web",
  demoUrl: "https://investoreye-sy.com/",
  githubUrl: "https://github.com/Omar086-star",
  featured: false,
},
// ... ]






  {
    id: "7",
    title: {
      ar: "إدارة المشاريع التقنية",
      fr: "Gestion de Projets Techniques",
    },
    description: {
      ar: "كتابة المواصفات التقنية وإدارة المشاريع باستخدام أدوات مثل Notion وKanban",
      fr: "Rédaction de spécifications techniques et gestion de projets avec outils comme Notion et tableaux Kanban",
    },
    image: "/images/projects/ww.png",
    technologies: ["Notion", "Kanban", "Agile", "Documentation", "Présentation"],
        demoUrl: "https://github.com/Omar086-star/syVeille-qwenta",

    category: "design",
    featured: false,
  },
]

export const categories = [
  { key: "all", label: { ar: "الكل", fr: "Tout" } },
  { key: "web", label: { ar: "مواقع ويب", fr: "Sites Web" } },
  { key: "mobile", label: { ar: "تطبيقات محمولة", fr: "Apps Mobiles" } },
  { key: "fullstack", label: { ar: "تطوير شامل", fr: "Full Stack" } },
  { key: "design", label: { ar: "تصميم", fr: "Design" } },
]
