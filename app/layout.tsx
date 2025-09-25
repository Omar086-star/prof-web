import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { LanguageProvider } from "@/contexts/language-context"
import { Suspense } from "react"
import { Toaster } from "@/components/toaster"
import { PerformanceMonitor } from "@/components/performance-monitor"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "مطور ويب     | Développeur Web Professionnel",
    template: "%s | مطور ويب   | Développeur Web Professionnel",
  },
  description:
    "موقع شخصي لمطور ويب محترف متخصص في تطوير المواقع والتطبيقات الحديثة باستخدام React, Next.js, TypeScript | Site personnel d'un développeur web professionnel spécialisé dans le développement de sites et applications modernes avec React, Next.js, TypeScript",
  generator: "Next.js",
  applicationName: "Portfolio Développeur Web",
  referrer: "origin-when-cross-origin",
  keywords: [
    "مطور ويب",
    "تطوير مواقع",
    "برمجة",
    "React",
    "Next.js",
    "TypeScript",
    "développeur web",
    "développement web",
    "programmation",
    "portfolio",
    "freelance",
    "full-stack developer",
  ],
  authors: [{ name: "Professional Web Developer", url: "https://portfolio-developer.vercel.app" }],
  creator: "Professional Web Developer",
  publisher: "Professional Web Developer",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://portfolio-developer.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "ar-SA": "/ar",
      "fr-FR": "/fr",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["fr_FR"],
    url: "https://portfolio-developer.vercel.app",
    siteName: "Portfolio Développeur Web Professionnel",
    title: "مطور ويب   | Développeur Web Professionnel",
    description:
      "موقع شخصي لمطور ويب محترف متخصص في تطوير المواقع والتطبيقات الحديثة | Site personnel d'un développeur web professionnel",
    images: [
      {
        url: "/images/developer-photo.jpg",
        width: 1200,
        height: 630,
        alt: "Professional Web Developer Photo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مطور ويب   | Développeur Web Professionnel",
    description: "موقع شخصي لمطور ويب   | Site personnel d'un développeur web professionnel",
    images: ["/images/developer-photo.jpg"],
    creator: "@webdeveloper",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//vercel.com" />
        <meta name="theme-color" content="#dea400" />
        <meta name="color-scheme" content="light dark" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.jpg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.jpg" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased dark`}>
        <div className="starry-background"></div>
        <Suspense fallback={null}>
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </Suspense>
        <Analytics />
        <SpeedInsights />
        {process.env.NODE_ENV === "development" && <PerformanceMonitor />}
      </body>
    </html>
  )
}
