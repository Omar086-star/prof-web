"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { type Language, type Translation, getTranslation, isRTL } from "@/lib/i18n"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translation
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar")
  const [t, setT] = useState<Translation>(getTranslation("ar"))

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "ar" || savedLanguage === "fr")) {
      setLanguage(savedLanguage)
      setT(getTranslation(savedLanguage))
    }
  }, [])

  useEffect(() => {
    // Update translation and save to localStorage
    setT(getTranslation(language))
    localStorage.setItem("language", language)

    // Update document direction
    document.documentElement.setAttribute("dir", isRTL(language) ? "rtl" : "ltr")
    document.documentElement.setAttribute("lang", language)
  }, [language])

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRTL: isRTL(language),
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
