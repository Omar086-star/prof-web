"use client"

import { useLanguage } from "@/contexts/language-context"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState, useRef } from "react"

export function SkillsShowcase() {
  const { t, isRTL } = useLanguage()
  const [counters, setCounters] = useState([0, 0, 0, 0])
  const [hasAnimated, setHasAnimated] = useState(false)
  const [animatingSkill, setAnimatingSkill] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "Docker",
    "AWS",
    "Git",
    "GraphQL",
  ]

  const stats = [
    { number: 5, label: isRTL ? "سنوات خبرة" : "Années d'expérience", suffix: "+" },
    { number: 50, label: isRTL ? "مشروع مكتمل" : "Projets complétés", suffix: "+" },
    { number: 30, label: isRTL ? "عميل راضي" : "Clients satisfaits", suffix: "+" },
    { number: 24, label: isRTL ? "دعم فني" : "Support technique", suffix: "/7" },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          // Animate each counter
          stats.forEach((stat, index) => {
            let current = 0
            const increment = stat.number / 50 // 50 steps for smooth animation
            const timer = setInterval(() => {
              current += increment
              if (current >= stat.number) {
                current = stat.number
                clearInterval(timer)
              }
              setCounters((prev) => {
                const newCounters = [...prev]
                newCounters[index] = Math.floor(current)
                return newCounters
              })
            }, 30) // 30ms interval for smooth animation
          })
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  const handleSkillClick = (skill: string) => {
    setAnimatingSkill(skill)
    setTimeout(() => setAnimatingSkill(null), 500)
  }

  useEffect(() => {
    if (hasAnimated) {
      const interval = setInterval(() => {
        const randomSkill = skills[Math.floor(Math.random() * skills.length)]
        setAnimatingSkill(randomSkill)
        setTimeout(() => setAnimatingSkill(null), 500)
      }, 3000) // Animate a random skill every 3 seconds

      return () => clearInterval(interval)
    }
  }, [hasAnimated, skills])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div
                  className={`text-3xl font-bold text-secondary mb-2 counter-animation ${hasAnimated ? "animate-pulse" : ""}`}
                >
                  {counters[index]}
                  {stat.suffix}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skills */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">{t.skills}</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              onClick={() => handleSkillClick(skill)}
              className={`px-4 py-2 text-sm font-medium cursor-pointer transition-all duration-300 hover:scale-105 ${
                animatingSkill === skill
                  ? "skill-shake bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "skill-glow hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}
