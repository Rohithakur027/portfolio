"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Eye, Star, BookOpen, Mountain, MapPin } from "lucide-react";
import Image from "next/image";

const courseProjects = [
  {
    title: "Tirthan Valley Tourism Website",
    description:
      "Developed a content-rich informational website for Tirthan Valley, a tourism destination in Himachal Pradesh, showcasing key attractions, activities, blogs, and visitor testimonials to promote the region as a travel destination.",
    image: "/images/tirthan-valley.webp",
    technologies: ["Next.js", "TailwindCSS", "SEO", "Responsive Design"],
    demoUrl: "#",
    githubUrl: "#",
    category: "Academic Project",
    featured: true,
    keyFeatures: [
      "Hero section highlighting Tirthan Valley as a 'hidden gem in the Himalayas'",
      "Detailed About section with location, natural beauty, and UNESCO connection",
      "Attractions pages for Great Himalayan National Park, Jalori Pass, and Serolsar Lake",
      "Activities & Experiences section covering trekking, fishing, and village tours",
      "Blog module with destination guides and local cuisine posts",
      "Testimonials section with 5-star visitor reviews"
    ],
    achievements: [
      "Designed and implemented landing page and content architecture",
      "Built reusable components for attractions, activities, and blog previews",
      "Structured SEO-friendly content around key destinations",
      "Integrated contact information and social links"
    ]
  }
];

export default function CourseSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="courses" className="py-16 md:py-24 bg-muted/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 border border-purple-500/20 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            scale: { duration: 4, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }
          }}
        />
      </div>

      <div className="section-container-full relative z-10">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20 mb-6"
          >
            <BookOpen className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              Academic Projects
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Coursework &{" "}
            <span className="gradient-text">Academic Projects</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle max-w-3xl"
          >
            Showcasing academic projects that demonstrate practical application of theoretical concepts,
            from tourism websites to real-world problem-solving implementations.
          </motion.p>
        </motion.div>

        {/* Course projects grid - 3 columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {courseProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}
              className="group"
            >
              <Card className="h-full border-2 hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-500 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden">
                {/* Project image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                      <Mountain className="w-3 h-3" />
                      {project.category}
                    </span>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/90 text-yellow-900 text-xs font-medium">
                        <Star className="w-3 h-3" />
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-purple-600 dark:text-purple-400">Key Features</h4>
                      <ul className="space-y-1">
                        {project.keyFeatures.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-purple-600 dark:text-purple-400">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="inline-flex items-center px-2 py-1 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-xs font-medium border border-purple-200/30 dark:border-purple-800/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0 space-y-4">
                  {/* Achievements */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-purple-600 dark:text-purple-400">What I Built</h4>
                    <ul className="space-y-1">
                      {project.achievements.map((achievement, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 hover:bg-purple-500 hover:text-white transition-colors"
                      asChild
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <Eye className="w-4 h-4 mr-2" />
                        View Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 hover:bg-purple-500 hover:text-white transition-colors"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Source
                      </a>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
