"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { useAITranslation } from "@/hooks/use-ai-translation"
import { Bot, RotateCcw, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export function AITranslateButton() {
  const { language, isRTL } = useLanguage()
  const { translateElement, restoreOriginalText, isTranslating } = useAITranslation()
  const [isTranslated, setIsTranslated] = useState(false)

  const handleTranslate = async () => {
    if (isTranslated) {
      // Restore original text
      const translatedElements = document.querySelectorAll('[data-translated="true"]')
      translatedElements.forEach((element) => {
        restoreOriginalText(element as HTMLElement)
      })
      setIsTranslated(false)
      toast({
        title: isRTL ? "تم استعادة النص الأصلي" : "Texte original restauré",
        description: isRTL
          ? "تم إرجاع المحتوى إلى اللغة الأصلية"
          : "Le contenu a été restauré dans la langue originale",
      })
      return
    }

    console.log("[v0] Starting translation process")

    // Translate dynamic content
    const elementsToTranslate = document.querySelectorAll(
      "p:not([data-translated]), h1:not([data-translated]), h2:not([data-translated]), h3:not([data-translated]), span:not([data-translated]), div:not([data-translated])",
    )

    console.log("[v0] Found elements to translate:", elementsToTranslate.length)

    const sourceLanguage = language === "ar" ? "fr" : "ar"
    let translatedCount = 0
    let errorCount = 0

    try {
      for (const element of Array.from(elementsToTranslate)) {
        const htmlElement = element as HTMLElement

        // Skip elements that are part of navigation, buttons, or UI components
        if (
          htmlElement.closest("nav") ||
          htmlElement.closest("button") ||
          htmlElement.closest('[role="button"]') ||
          htmlElement.classList.contains("sr-only") ||
          htmlElement.getAttribute("aria-hidden") === "true" ||
          !htmlElement.textContent?.trim() ||
          htmlElement.textContent.trim().length < 3
        ) {
          continue
        }

        try {
          await translateElement(htmlElement, language, sourceLanguage)
          translatedCount++
        } catch (error) {
          console.error("[v0] Failed to translate element:", error)
          errorCount++
          continue
        }
      }

      console.log("[v0] Translation completed. Success:", translatedCount, "Errors:", errorCount)

      if (translatedCount > 0) {
        setIsTranslated(true)
        toast({
          title: isRTL ? "تمت الترجمة بنجاح" : "Traduction réussie",
          description: isRTL
            ? `تم ترجمة ${translatedCount} عنصر بالذكاء الاصطناعي`
            : `${translatedCount} éléments traduits par IA`,
        })
      } else {
        toast({
          title: isRTL ? "لا توجد عناصر للترجمة" : "Aucun élément à traduire",
          description: isRTL ? "لم يتم العثور على محتوى قابل للترجمة" : "Aucun contenu traduisible trouvé",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("[v0] Translation process error:", error)

      let errorMessage = isRTL ? "حدث خطأ أثناء الترجمة" : "Une erreur s'est produite lors de la traduction"

      if (error instanceof Error) {
        if (error.message.includes("API key")) {
          errorMessage = isRTL ? "مفتاح API غير صحيح" : "Clé API invalide"
        } else if (error.message.includes("quota")) {
          errorMessage = isRTL ? "تم تجاوز حد الاستخدام" : "Quota API dépassé"
        }
      }

      toast({
        title: isRTL ? "خطأ في الترجمة" : "Erreur de traduction",
        description: errorMessage,
        variant: "destructive",
      })
    }
  }

  // Reset translation state when language changes
  useEffect(() => {
    setIsTranslated(false)
  }, [language])

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleTranslate}
      disabled={isTranslating}
      className="flex items-center gap-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
    >
      {isTranslating ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isTranslated ? (
        <RotateCcw className="h-4 w-4" />
      ) : (
        <Bot className="h-4 w-4" />
      )}
      <span className="font-medium">
        {isTranslating
          ? isRTL
            ? "جاري الترجمة..."
            : "Traduction..."
          : isTranslated
            ? isRTL
              ? "استعادة الأصل"
              : "Restaurer"
            : isRTL
              ? "ترجمة ذكية"
              : "Traduction IA"}
      </span>
    </Button>
  )
}
