"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { blogPosts, blogCategories, type BlogPost } from "@/lib/blog-data"
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react"
import Image from "next/image"

export function BlogSection() {
  const { t, language, isRTL } = useLanguage()
  const [activeCategory, setActiveCategory] = useState("all")
  const [showAll, setShowAll] = useState(false)

  const filteredPosts = blogPosts.filter((post) => {
    if (activeCategory === "all") return true
    const categoryKey = post.category[language].toLowerCase().replace(/\s+/g, "-")
    return (
      categoryKey.includes(activeCategory.split("-")[0]) ||
      (activeCategory === "web-dev" && categoryKey.includes("تطوير")) ||
      (activeCategory === "programming" && categoryKey.includes("برمجة")) ||
      (activeCategory === "performance" && categoryKey.includes("تحسين")) ||
      (activeCategory === "design" && categoryKey.includes("تصميم"))
    )
  })

  const displayedPosts = showAll ? filteredPosts : filteredPosts.slice(0, 6)

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t.blog}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {isRTL
              ? "مقالات تقنية ونصائح في تطوير الويب والبرمجة"
              : "Articles techniques et conseils en développement web et programmation"}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <BookOpen className="w-5 h-5 text-muted-foreground mt-2 mr-4 rtl:mr-0 rtl:ml-4" />
          {blogCategories.map((category) => (
            <Button
              key={category.key}
              variant={activeCategory === category.key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.key)}
              className={`${
                activeCategory === category.key
                  ? "bg-primary text-primary-foreground"
                  : "border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              }`}
            >
              {category.label[language]}
            </Button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* Show More Button */}
        {filteredPosts.length > 6 && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAll(!showAll)}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              {showAll ? (isRTL ? "عرض أقل" : "Voir moins") : isRTL ? "عرض المزيد" : "Voir plus"}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function BlogCard({ post }: { post: BlogPost }) {
  const { language, isRTL } = useLanguage()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return isRTL
      ? date.toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" })
      : date.toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })
  }

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-primary/20">
      <div className="relative overflow-hidden">
        <Image
          src={post.image || "/placeholder.svg"}
          alt={post.title[language]}
          width={600}
          height={300}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {post.featured && (
          <Badge className="absolute top-3 left-3 rtl:left-auto rtl:right-3 bg-primary text-primary-foreground">
            {isRTL ? "مميز" : "Vedette"}
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button size="sm" variant="secondary">
            <ArrowRight className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 rtl:rotate-180" />
            {isRTL ? "اقرأ المقال" : "Lire l'article"}
          </Button>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{post.readTime[language]}</span>
          </div>
        </div>

        <Badge variant="outline" className="text-xs border-secondary text-secondary mb-3">
          {post.category[language]}
        </Badge>

        <h3 className="text-xl font-semibold text-foreground mb-2 text-balance line-clamp-2">{post.title[language]}</h3>

        <p className="text-muted-foreground mb-4 text-pretty leading-relaxed line-clamp-3">{post.excerpt[language]}</p>

        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs bg-secondary/10 text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
