"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { ArrowDown, Mail, Eye } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const { t, isRTL } = useLanguage()

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`space-y-6 ${isRTL ? "lg:order-2" : "lg:order-1"}`}>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
                <span className="text-foreground">{t.heroTitle}</span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-secondary font-medium text-pretty">{t.heroSubtitle}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-2xl">{t.heroDescription}</p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Eye className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
                {t.viewPortfolio}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
                {t.contactMe}
              </Button>
            </div>

            {/* Scroll Indicator */}
            <div className="pt-8">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground animate-bounce"
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ArrowDown className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Developer Photo */}
          <div className={`flex justify-center ${isRTL ? "lg:order-1" : "lg:order-2"}`}>
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl transform scale-110"></div>

              {/* Photo container */}
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <Image
                  src="/images/developer-photo.jpg"
                  alt="Professional Web Developer"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 320px, 384px"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-secondary rounded-full animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 -left-8 w-6 h-6 bg-primary/60 rounded-full animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
