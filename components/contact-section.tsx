"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"
import { Send, Mail, Phone, MapPin, Clock, Loader2 } from "lucide-react"

export function ContactSection() {
  const { t, language, isRTL } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const contactInfo = [
    {
      icon: Mail,
      title: {
        ar: "البريد الإلكتروني",
        fr: "Email",
      },
      value: "office@mulla-web.org",
      href: "office@mulla-web.org",
    },
    {
      icon: Phone,
      title: {
        ar: "الهاتف",
        fr: "Téléphone",
      },
      value: "+33658899254",
      href: "+33658899254",
    },
    {
      icon: MapPin,
      title: {
        ar: "الموقع",
        fr: "Localisation",
      },
      value: {
        ar: "ليل ، فرنسا",
        fr: "Lille,   France",
      },
    },
    {
      icon: Clock,
      title: {
        ar: "ساعات العمل",
        fr: "Heures de travail",
      },
      value: {
        ar: "الاثنين - الخميس: 9:00 - 18:00",
        fr: "Lun - Jeu: 9:00 - 18:00",
      },
    },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: isRTL ? "تم إرسال الرسالة بنجاح" : "Message envoyé avec succès",
        description: isRTL
          ? "شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن."
          : "Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.",
      })

      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      toast({
        title: isRTL ? "خطأ في الإرسال" : "Erreur d'envoi",
        description: isRTL ? "حدث خطأ أثناء إرسال الرسالة" : "Une erreur s'est produite lors de l'envoi",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t.contactTitle}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            {t.contactDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              {isRTL ? "معلومات التواصل" : "Informations de Contact"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                const displayValue = typeof info.value === "string" ? info.value : info.value[language]

                return (
                  <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground mb-1">{info.title[language]}</h4>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-muted-foreground hover:text-primary transition-colors text-sm"
                            >
                              {displayValue}
                            </a>
                          ) : (
                            <p className="text-muted-foreground text-sm">{displayValue}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Call to Action */}
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-0">
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {isRTL ? "هل لديك مشروع في ذهنك؟" : "Vous avez un projet en tête ?"}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  {isRTL
                    ? "دعنا نتحدث ونحول فكرتك إلى واقع رقمي مميز"
                    : "Parlons-en et transformons votre idée en réalité numérique exceptionnelle"}
                </p>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {isRTL ? "ابدأ مشروعك" : "Démarrer votre projet"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-xl font-semibold text-foreground">
                  {isRTL ? "أرسل رسالة" : "Envoyer un message"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-foreground">
                      {t.name}
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder={isRTL ? "اكتب اسمك الكامل" : "Votre nom complet"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      {t.email}
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder={isRTL ? "بريدك الإلكتروني" : "Votre adresse email"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-foreground">
                      {t.message}
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full resize-none"
                      placeholder={
                        isRTL
                          ? "اكتب رسالتك هنا... أخبرنا عن مشروعك أو استفسارك"
                          : "Écrivez votre message ici... Parlez-nous de votre projet ou de votre demande"
                      }
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 animate-spin" />
                        {isRTL ? "جاري الإرسال..." : "Envoi en cours..."}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                        {t.send}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
