"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { projects, categories, type Project } from "@/lib/portfolio-data"
import { ExternalLink, Github, Filter } from "lucide-react"
import Image from "next/image"

export function PortfolioSection() {
  const { t, language, isRTL } = useLanguage()
  const [activeCategory, setActiveCategory] = useState("all")
  const [showAll, setShowAll] = useState(false)

  const filteredProjects = projects.filter((project) => activeCategory === "all" || project.category === activeCategory)

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6)

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t.portfolioTitle}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{t.portfolioDescription}</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <Filter className="w-5 h-5 text-muted-foreground mt-2 mr-4 rtl:mr-0 rtl:ml-4" />
          {categories.map((category) => (
            <Button
              key={category.key}
              variant={activeCategory === category.key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.key)}
              className={`${
                activeCategory === category.key
                  ? "bg-primary text-primary-foreground"
                  : "border-muted-foreground text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {category.label[language]}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Show More Button */}
        {filteredProjects.length > 6 && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAll(!showAll)}
              className="border-primary text-primary cdcd hover:bg-primary hover:text-primary-foreground"
            >
              {showAll ? (isRTL ? "عرض أقل" : "Voir moins") : t.allProjects}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { language, isRTL } = useLanguage()

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-primary/20">
      <div className="relative overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title[language]}
          width={600}
          height={400}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {project.featured && (
          <Badge className="absolute top-3 left-3 rtl:left-auto rtl:right-3 bg-primary text-white shadow-lg">
            {isRTL ? "مميز" : "Vedette"}
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {project.demoUrl && (
            <Button size="sm" variant="secondary" asChild>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                {isRTL ? "معاينة" : "Demo"}
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button size="sm" variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                {isRTL ? "كود" : "Code"}
              </a>
            </Button>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2 text-balance">{project.title[language]}</h3>
        <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">{project.description[language]}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-xs bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground border border-border"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
