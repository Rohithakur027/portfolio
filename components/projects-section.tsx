"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ExternalLink, Github, Eye, Star, Zap } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Tirthan Valley Tourism Website",
    description:
      "Built a content-rich informational website for Tirthan Valley tourism destination, showcasing attractions, activities, blogs, and testimonials. Implemented SEO-friendly content architecture with reusable components for attractions, activities, and blog previews. Structured content around key destinations like Great Himalayan National Park, Jalori Pass, and Serolsar Lake.",
    image: "/projects/tirthan-valley-tourism-website.webp",
    technologies: ["Next.js", "TailwindCSS", "SEO", "Responsive Design"],
    demoUrl: "#",
    githubUrl: "#",
    category: "Tourism & Content Platform",
    featured: true,
    stats: { content: "SEO Optimized", engagement: "User Focused" },
    type: "academic"
  },
  {
    title: "Real-Time Cryptocurrency Exchange Platform",
    description:
      "Engineered a high-performance trading platform with real-time order matching using WebSocket for low-latency communication. Implemented time-series database for market snapshots with features including order books, limit/market orders, and candlestick charts. Architected scalable order processing using Redis queues and pub/sub to handle concurrent requests, ensuring ACID compliance.",
    image: "/projects/real-time-cryptocurrency-exchange-platform.webp",
    technologies: ["Node.js", "WebSocket", "Redis", "TimescaleDB", "PostgreSQL", "React", "Docker"],
    demoUrl: "#",
    githubUrl: "#",
    category: "Full-Stack Trading Platform",
    featured: true,
    stats: { performance: "Low Latency", transactions: "ACID Compliant" },
    type: "professional"
  },
  {
    title: "Workflow Automation Platform (Zapier Clone)",
    description:
      "Developed a comprehensive workflow automation system with event-driven architecture and webhook support for real-time trigger detection. Built visual drag-and-drop workflow builder using React for Gmail and Google Sheets integrations. Designed scalable background job processing with message queues, implementing retry logic and error handling for workflows.",
    image: "/projects/workflow-automation-platform-zapier-clone.svg",
    technologies: ["Node.js", "React", "PostgreSQL", "Redis Queue", "OAuth 2.0", "Google APIs", "Docker"],
    demoUrl: "#",
    githubUrl: "#",
    category: "Automation & Integration Platform",
    featured: true,
    stats: { integrations: "Gmail + Sheets", architecture: "Event-Driven" },
    type: "professional"
  },
  {
    title: "Stellar Aviation Solutions - Company Website",
    description:
      "Designed and implemented responsive company website using Next.js and TailwindCSS, improving mobile UX by 40%. Integrated Google Sheets API to automate lead capture, increasing lead volume by 45% and reducing manual processing by 60%. Applied SEO best practices and performance optimization, achieving 100% growth in organic leads.",
    image: "/projects/stellar-aviation-solutions-company-website.svg",
    technologies: ["Next.js", "TailwindCSS", "Google Sheets API", "SEO"],
    demoUrl: "#",
    githubUrl: "#",
    category: "Business Website & Lead Generation",
    featured: false,
    stats: { growth: "100% Organic", leads: "45% Increase" },
    type: "professional"
  },
];

function ProjectCard({ project, index, featured = false, compact = false }: {
  project: typeof projects[0];
  index: number;
  featured?: boolean;
  compact?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]));
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -10 }}
      className="group"
    >
      <Card className={`overflow-hidden border-2 hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-500 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl hover:shadow-purple-500/10 ${
        featured ? 'h-full' : compact ? 'h-80' : 'h-96'
      }`}>
        {/* Image container with overlay */}
        <div className={`relative overflow-hidden ${
          featured ? 'h-64' : compact ? 'h-40' : 'h-48'
        }`}>
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 z-10"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110"
          />

          {/* Featured badge */}
          {project.featured && (
            <motion.div
              className="absolute top-4 right-4 z-20"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <Star className="w-3 h-3" />
                Featured
              </div>
            </motion.div>
          )}

          {/* Category badge */}
          <div className="absolute top-4 left-4 z-20">
            <motion.div
              className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium"
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              {project.category}
            </motion.div>
          </div>

          {/* Hover overlay with stats */}
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center text-white">
              <motion.div
                className="flex items-center justify-center gap-4 mb-4"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {Object.entries(project.stats).map(([key, value], statIndex) => (
                  <motion.div
                    key={key}
                    className="text-center"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ delay: statIndex * 0.1 }}
                  >
                    <div className="text-2xl font-bold">{value}</div>
                    <div className="text-xs opacity-80 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
                  <Eye className="w-4 h-4 mr-2" />
                  Quick View
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <CardContent className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
              {project.title}
            </h3>

            <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </motion.div>

          {/* Technology tags with animation */}
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            {project.technologies.map((tech, techIndex) => (
              <motion.span
                key={techIndex}
                className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full text-sm font-medium border border-purple-200/20 dark:border-purple-800/20 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-blue-500/20 transition-all duration-300"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 + techIndex * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1"
          >
            <Button asChild variant="default" size="sm" className="w-full group/btn">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <ExternalLink className="h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                Live Demo
                <Zap className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1"
          >
            <Button asChild variant="outline" size="sm" className="w-full group/btn border-2 hover:border-purple-500/50 transition-colors">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Github className="h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                Code
              </a>
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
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
    <section id="projects" className="py-16 md:py-24 bg-muted/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 border border-purple-500/10 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.5, 1],
          }}
          transition={{
            rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }
          }}
        />
        <motion.div
          className="absolute bottom-32 right-16 w-32 h-32 border border-blue-500/10 rounded-lg rotate-45"
          animate={{
            rotate: [45, 135, 45],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="section-container-full relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20 mb-6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Zap className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              Portfolio Showcase
            </span>
          </motion.div>

          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Crafting Digital{" "}
            <span className="gradient-text">Masterpieces</span>
          </motion.h2>

          <motion.p
            className="section-subtitle max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Each project represents a unique challenge solved with creativity,
            cutting-edge technologies, and attention to user experience.
          </motion.p>
        </motion.div>

        {/* Standard 3-Column Card Grid Layout */}
        <div className="relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-20 left-10 w-20 h-20 border border-purple-500/10 rounded-full"
              animate={{
                rotate: -360,
                scale: [1, 1.2, 1],
              }}
              transition={{
                rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                scale: { duration: 6, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }
              }}
            />
            <motion.div
              className="absolute bottom-40 right-20 w-16 h-16 border border-blue-500/10 rounded-lg rotate-45"
              animate={{
                rotate: [45, 135, 45],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative z-10"
          >
            {/* Standard 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{
                    y: -4,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 400, damping: 25 }
                  }}
                  className="group"
                >
                  <ProjectCard project={project} index={index} />

                  {/* Project type badge */}
                  <motion.div
                    className="absolute top-4 right-4 z-20"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      project.type === 'academic'
                        ? 'bg-green-500/90 text-white'
                        : 'bg-blue-500/90 text-white'
                    }`}>
                      {project.type === 'academic' ? '🎓 Academic' : '💼 Professional'}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20 hover:border-purple-300 dark:hover:border-purple-700 transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5 text-purple-500" />
            <span className="font-medium text-purple-600 dark:text-purple-400">
              More projects on GitHub
            </span>
            <ExternalLink className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
