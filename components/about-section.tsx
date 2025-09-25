"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Calendar, MapPin, Mail, Phone, Linkedin, Github } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const { t, language, isRTL } = useLanguage()

  const experiences = [
    {
      title: {
        ar: "مطور ويب أول",
        fr: "Développeur Web Senior",
      },
      company: {
        ar: "شركة التقنيات المتقدمة",
        fr: "Technologies Avancées Inc.",
      },
      period: {
        ar: "2021 - الحاضر",
        fr: "2021 - Présent",
      },
      description: {
        ar: "قيادة فريق تطوير لإنشاء تطبيقات ويب متقدمة باستخدام React و Node.js",
        fr: "Direction d'équipe de développement pour créer des applications web avancées avec React et Node.js",
      },
    },
    {
      title: {
        ar: "مطور ويب",
        fr: "Développeur Web",
      },
      company: {
        ar: "استوديو الإبداع الرقمي",
        fr: "Studio Créatif Numérique",
      },
      period: {
        ar: "2019 - 2021",
        fr: "2019 - 2021",
      },
      description: {
        ar: "تطوير مواقع إلكترونية متجاوبة وتطبيقات ويب تفاعلية للعملاء",
        fr: "Développement de sites web responsives et d'applications web interactives pour clients",
      },
    },
    {
      title: {
        ar: "مطور واجهات أمامية",
        fr: "Développeur Frontend",
      },
      company: {
        ar: "شركة الحلول الذكية",
        fr: "Solutions Intelligentes SARL",
      },
      period: {
        ar: "2018 - 2019",
        fr: "2018 - 2019",
      },
      description: {
        ar: "تصميم وتطوير واجهات المستخدم الحديثة باستخدام HTML5, CSS3, و JavaScript",
        fr: "Conception et développement d'interfaces utilisateur modernes avec HTML5, CSS3 et JavaScript",
      },
    },
  ]

  const certifications = [
    "AWS Certified Developer",
    "Google Cloud Professional",
    "Meta React Developer",
    "MongoDB Certified Developer",
  ]

  const personalInfo = {
    location: {
      ar: "الرياض، المملكة العربية السعودية",
      fr: "Riyadh, Arabie Saoudite",
    },
    email: "developer@example.com",
    phone: "+966 50 123 4567",
    linkedin: "linkedin.com/in/developer",
    github: "github.com/developer",
  }

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t.aboutTitle}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            {t.aboutDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Personal Info & Photo */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="text-center mb-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary/20">
                    <Image
                      src="/images/developer-photo.jpg"
                      alt="Professional Developer"
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {isRTL ? "أحمد محمد" : "Ahmed Mohammed"}
                  </h3>
                  <p className="text-secondary font-medium">{t.heroTitle}</p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{personalInfo.location[language]}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`https://${personalInfo.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`https://${personalInfo.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Download className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                  {t.downloadCV}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Experience & Certifications */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-primary" />
                {t.experience}
              </h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h4 className="text-lg font-semibold text-foreground">{exp.title[language]}</h4>
                          <p className="text-secondary font-medium">{exp.company[language]}</p>
                        </div>
                        <Badge variant="outline" className="text-xs border-primary text-primary w-fit">
                          {exp.period[language]}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.description[language]}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {isRTL ? "الشهادات المهنية" : "Certifications Professionnelles"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <p className="font-medium text-foreground text-sm">{cert}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
