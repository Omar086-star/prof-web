export type Language = "ar" | "fr"

export interface Translation {
  // Navigation
  home: string
  about: string
  portfolio: string
  blog: string
  contact: string

  // Hero Section
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  viewPortfolio: string
  contactMe: string

  // About Section
  aboutTitle: string
  aboutDescription: string
  skills: string
  experience: string
  downloadCV: string

  // Portfolio Section
  portfolioTitle: string
  portfolioDescription: string
  viewProject: string
  allProjects: string

  // Contact Section
  contactTitle: string
  contactDescription: string
  name: string
  email: string
  message: string
  send: string

  // Footer
  rightsReserved: string
}

export const translations: Record<Language, Translation> = {
  ar: {
    // Navigation
    home: "الرئيسية",
    about: "نبذة عني",
    portfolio: "أعمالي",
    blog: "المدونة",
    contact: "تواصل معي",

    // Hero Section
    heroTitle: "مطور ويب  ",
    heroSubtitle: "أحول الأفكار إلى تجارب رقمية مميزة",
    heroDescription:
      "متخصص في تطوير مواقع الويب الحديثة باستخدام أحدث التقنيات. أقدم حلولاً مبتكرة تجمع بين التصميم الجميل والأداء العالي.",
    viewPortfolio: "استعرض أعمالي",
    contactMe: "تواصل معي",

    // About Section
    aboutTitle: "نبذة عني",
    aboutDescription:
      "مطور ويب شغوف بخبرة تزيد عن 5 سنوات في تطوير التطبيقات والمواقع الإلكترونية. أتخصص في تقنيات الويب الحديثة وأسعى دائماً لتقديم أفضل الحلول التقنية.",
    skills: "المهارات",
    experience: "الخبرة",
    downloadCV: "تحميل السيرة الذاتية",

    // Portfolio Section
    portfolioTitle: "أعمالي",
    portfolioDescription: "مجموعة مختارة من أفضل مشاريعي التي تعكس خبرتي في تطوير الويب",
    viewProject: "عرض المشروع",
    allProjects: "جميع المشاريع",

    // Contact Section
    contactTitle: "تواصل معي",
    contactDescription: "هل لديك مشروع في ذهنك؟ دعنا نتحدث ونحوله إلى واقع",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    send: "إرسال",

    // Footer
    rightsReserved: "جميع الحقوق محفوظة",
  },
  fr: {
    // Navigation
    home: "Accueil",
    about: "À propos",
    portfolio: "Portfolio",
    blog: "Blog",
    contact: "Contact",

    // Hero Section
    heroTitle: "Développeur Web Professionnel",
    heroSubtitle: "Je transforme les idées en expériences numériques exceptionnelles",
    heroDescription:
      "Spécialisé dans le développement de sites web modernes avec les dernières technologies. Je propose des solutions innovantes alliant design élégant et haute performance.",
    viewPortfolio: "Voir mon portfolio",
    contactMe: "Me contacter",

    // About Section
    aboutTitle: "À propos de moi",
    aboutDescription:
      "Développeur web passionné avec plus de 5 ans d'expérience dans le développement d'applications et de sites web. Je me spécialise dans les technologies web modernes et je m'efforce toujours de fournir les meilleures solutions techniques.",
    skills: "Compétences",
    experience: "Expérience",
    downloadCV: "Télécharger le CV",

    // Portfolio Section
    portfolioTitle: "Mon Portfolio",
    portfolioDescription: "Une sélection de mes meilleurs projets qui reflètent mon expertise en développement web",
    viewProject: "Voir le projet",
    allProjects: "Tous les projets",

    // Contact Section
    contactTitle: "Contactez-moi",
    contactDescription: "Vous avez un projet en tête ? Parlons-en et donnons-lui vie",
    name: "Nom",
    email: "Email",
    message: "Message",
    send: "Envoyer",

    // Footer
    rightsReserved: "Tous droits réservés",
  },
}

export function getTranslation(language: Language): Translation {
  return translations[language]
}

export function isRTL(language: Language): boolean {
  return language === "ar"
}
