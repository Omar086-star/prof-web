export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Professional Web Developer",
    jobTitle: "Full-Stack Web Developer",
    description:
      "Professional web developer specializing in modern web applications using React, Next.js, and TypeScript",
    url: "https://portfolio-developer.vercel.app",
    image: "https://portfolio-developer.vercel.app/images/developer-photo.jpg",
    sameAs: [
      "https://github.com/webdeveloper",
      "https://linkedin.com/in/webdeveloper",
      "https://twitter.com/webdeveloper",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "Full-Stack Development",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Freelance Web Developer",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "MA",
    },
    offers: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Web Development Services",
        description: "Professional web development services including frontend, backend, and full-stack development",
      },
    },
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
