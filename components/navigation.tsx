"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { AITranslateButton } from "@/components/ai-translate-button"
import { useLanguage } from "@/contexts/language-context"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const { t, isRTL } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "portfolio", href: "#portfolio" },
    { key: "blog", href: "#blog" },
    { key: "contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-primary">{isRTL ? "مطور ويب" : "Dev Web"}</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
                >
                  {t[item.key as keyof typeof t]}
                </a>
              ))}
            </div>
          </div>

          {/* Language Switcher, AI Translate & Mobile Menu Button */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <AITranslateButton />
            <LanguageSwitcher />

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-border">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="block text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t[item.key as keyof typeof t]}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
