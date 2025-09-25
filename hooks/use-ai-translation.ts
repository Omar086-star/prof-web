"use client"

import { useState } from "react"
import type { Language } from "@/lib/i18n"

interface TranslationCache {
  [key: string]: string
}

export function useAITranslation() {
  const [isTranslating, setIsTranslating] = useState(false)
  const [cache, setCache] = useState<TranslationCache>({})

  const translateText = async (text: string, targetLanguage: Language, sourceLanguage: Language): Promise<string> => {
    // Create cache key
    const cacheKey = `${text}-${sourceLanguage}-${targetLanguage}`

    // Check cache first
    if (cache[cacheKey]) {
      console.log("[v0] Using cached translation")
      return cache[cacheKey]
    }

    setIsTranslating(true)
    console.log("[v0] Starting translation request")

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          targetLanguage,
          sourceLanguage,
        }),
      })

      console.log("[v0] Translation API response status:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        console.log("[v0] Translation API error:", errorData)
        throw new Error(errorData.error || "Translation failed")
      }

      const { translatedText } = await response.json()
      console.log("[v0] Translation successful")

      if (!translatedText || typeof translatedText !== "string") {
        throw new Error("Invalid translation response")
      }

      // Update cache
      setCache((prev) => ({
        ...prev,
        [cacheKey]: translatedText,
      }))

      return translatedText
    } catch (error) {
      console.error("[v0] Translation error in hook:", error)
      throw error
    } finally {
      setIsTranslating(false)
    }
  }

  const translateElement = async (element: HTMLElement, targetLanguage: Language, sourceLanguage: Language) => {
    const originalText = element.textContent || ""
    if (!originalText.trim()) return

    try {
      console.log("[v0] Translating element:", originalText.substring(0, 30) + "...")
      const translatedText = await translateText(originalText, targetLanguage, sourceLanguage)
      element.textContent = translatedText
      element.setAttribute("data-translated", "true")
      element.setAttribute("data-original", originalText)
      console.log("[v0] Element translation completed")
    } catch (error) {
      console.error("[v0] Element translation error:", error)
      throw error
    }
  }

  const restoreOriginalText = (element: HTMLElement) => {
    const originalText = element.getAttribute("data-original")
    if (originalText) {
      element.textContent = originalText
      element.removeAttribute("data-translated")
      element.removeAttribute("data-original")
    }
  }

  return {
    translateText,
    translateElement,
    restoreOriginalText,
    isTranslating,
  }
}
