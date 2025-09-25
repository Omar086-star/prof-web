export interface BlogPost {
  id: string
  title: {
    ar: string
    fr: string
  }
  excerpt: {
    ar: string
    fr: string
  }
  content: {
    ar: string
    fr: string
  }
  image: string
  category: {
    ar: string
    fr: string
  }
  tags: string[]
  publishedAt: string
  readTime: {
    ar: string
    fr: string
  }
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: {
      ar: "مستقبل تطوير الويب مع React 18",
      fr: "L'avenir du développement web avec React 18",
    },
    excerpt: {
      ar: "استكشف الميزات الجديدة في React 18 وكيف ستغير طريقة تطوير التطبيقات",
      fr: "Explorez les nouvelles fonctionnalités de React 18 et comment elles vont changer le développement d'applications",
    },
    content: {
      ar: "React 18 يقدم ميزات ثورية جديدة مثل Concurrent Features و Automatic Batching التي تحسن من أداء التطبيقات بشكل كبير. في هذا المقال، سنستكشف هذه الميزات وكيفية استخدامها في مشاريعك القادمة...",
      fr: "React 18 introduit de nouvelles fonctionnalités révolutionnaires comme les Concurrent Features et l'Automatic Batching qui améliorent considérablement les performances des applications. Dans cet article, nous explorerons ces fonctionnalités et comment les utiliser dans vos projets futurs...",
    },
    image: "/images/react-18-features-blog.png",
    category: {
      ar: "تطوير الويب",
      fr: "Développement Web",
    },
    tags: ["React", "JavaScript", "Frontend"],
    publishedAt: "2024-01-15",
    readTime: {
      ar: "5 دقائق قراءة",
      fr: "5 min de lecture",
    },
    featured: true,
  },
  {
    id: "2",
    title: {
      ar: "أفضل الممارسات في TypeScript للمطورين",
      fr: "Meilleures pratiques TypeScript pour développeurs",
    },
    excerpt: {
      ar: "تعلم أفضل الممارسات في TypeScript لكتابة كود أكثر أماناً وقابلية للصيانة",
      fr: "Apprenez les meilleures pratiques TypeScript pour écrire du code plus sûr et maintenable",
    },
    content: {
      ar: "TypeScript أصبح أداة أساسية في تطوير JavaScript الحديث. في هذا المقال، سنتعلم أفضل الممارسات لاستخدام TypeScript بفعالية، من تعريف الأنواع إلى استخدام Generic Types...",
      fr: "TypeScript est devenu un outil essentiel dans le développement JavaScript moderne. Dans cet article, nous apprendrons les meilleures pratiques pour utiliser TypeScript efficacement, de la définition des types à l'utilisation des Generic Types...",
    },
    image: "/images/typescript-best-practices.jpg",
    category: {
      ar: "البرمجة",
      fr: "Programmation",
    },
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    publishedAt: "2024-01-10",
    readTime: {
      ar: "7 دقائق قراءة",
      fr: "7 min de lecture",
    },
    featured: false,
  },
  {
    id: "3",
    title: {
      ar: "تحسين أداء تطبيقات Next.js",
      fr: "Optimisation des performances des applications Next.js",
    },
    excerpt: {
      ar: "استراتيجيات متقدمة لتحسين أداء تطبيقات Next.js وتحسين تجربة المستخدم",
      fr: "Stratégies avancées pour optimiser les performances des applications Next.js et améliorer l'expérience utilisateur",
    },
    content: {
      ar: "أداء التطبيق هو عامل حاسم في نجاح أي موقع ويب. Next.js يوفر العديد من الأدوات والتقنيات لتحسين الأداء. سنتعلم في هذا المقال كيفية استخدام Image Optimization، Code Splitting، وتقنيات أخرى...",
      fr: "Les performances de l'application sont un facteur crucial dans le succès de tout site web. Next.js fournit de nombreux outils et techniques pour optimiser les performances. Dans cet article, nous apprendrons comment utiliser l'Image Optimization, le Code Splitting et d'autres techniques...",
    },
    image: "/images/nextjs-performance-optimization.jpg",
    category: {
      ar: "تحسين الأداء",
      fr: "Optimisation",
    },
    tags: ["Next.js", "Performance", "Optimization"],
    publishedAt: "2024-01-05",
    readTime: {
      ar: "6 دقائق قراءة",
      fr: "6 min de lecture",
    },
    featured: true,
  },
  {
    id: "4",
    title: {
      ar: "دليل شامل لـ Tailwind CSS",
      fr: "Guide complet de Tailwind CSS",
    },
    excerpt: {
      ar: "تعلم كيفية استخدام Tailwind CSS لبناء واجهات مستخدم جميلة ومتجاوبة",
      fr: "Apprenez à utiliser Tailwind CSS pour créer des interfaces utilisateur belles et responsives",
    },
    content: {
      ar: "Tailwind CSS هو إطار عمل CSS utility-first يسمح ببناء تصاميم مخصصة بسرعة. في هذا الدليل الشامل، سنتعلم كيفية استخدام Tailwind CSS من الأساسيات إلى التقنيات المتقدمة...",
      fr: "Tailwind CSS est un framework CSS utility-first qui permet de construire rapidement des designs personnalisés. Dans ce guide complet, nous apprendrons comment utiliser Tailwind CSS des bases aux techniques avancées...",
    },
    image: "/images/project-management-dashboard.png",
    category: {
      ar: "التصميم",
      fr: "Design",
    },
    tags: ["Tailwind CSS", "CSS", "Design"],
    publishedAt: "2023-12-28",
    readTime: {
      ar: "8 دقائق قراءة",
      fr: "8 min de lecture",
    },
    featured: false,
  },
]

export const blogCategories = [
  { key: "all", label: { ar: "جميع المقالات", fr: "Tous les articles" } },
  { key: "web-dev", label: { ar: "تطوير الويب", fr: "Développement Web" } },
  { key: "programming", label: { ar: "البرمجة", fr: "Programmation" } },
  { key: "performance", label: { ar: "تحسين الأداء", fr: "Optimisation" } },
  { key: "design", label: { ar: "التصميم", fr: "Design" } },
]

export function getBlogPostById(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured)
}

export function getRecentPosts(limit = 3): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, limit)
}
