"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code2,
  Database,
  Server,
  Layers,
  Trophy,
  Zap,
  Cpu,
} from "lucide-react";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    description: "Building interactive user interfaces with modern frameworks",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "React.js", "Next.js", "TailwindCSS", "ShadCN", "Responsive Design"],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    description: "Creating robust server-side applications and APIs",
    skills: ["Node.js", "Express.js", "RESTful APIs", "WebSockets", "OAuth 2.0", "JWT", "Webhooks"],
  },
  {
    title: "Infrastructure & Tools",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    description: "Databases, deployment, and development workflow",
    skills: ["SQL", "PostgreSQL", "MongoDB", "Redis", "TimescaleDB", "Docker", "Vercel", "Git", "GitHub", "VS Code", "Postman", "Google Sheets API", "SEO"],
  },
  {
    title: "System Design & Architecture",
    icon: Layers,
    color: "from-indigo-500 to-purple-500",
    description: "Architecting scalable and efficient systems",
    skills: ["HLD", "LLD", "Microservices", "Pub/Sub", "Event-Driven Architecture", "Caching", "Message Queues", "Web Security", "Performance Optimization"],
  },
  {
    title: "Programming Fundamentals",
    icon: Cpu,
    color: "from-orange-500 to-red-500",
    description: "Core computer science and programming concepts",
    skills: ["C++", "Data Structures & Algorithms", "OOP", "SOLID Principles", "Design Patterns", "Computer Networks", "DBMS", "Operating Systems"],
  },
  {
    title: "AI & Automation",
    icon: Zap,
    color: "from-cyan-500 to-blue-500",
    description: "Building intelligent systems with AI, APIs, and automation",
    skills: ["Agentic AI", "RAG", "OpenAI API", "AI Integration", "n8n"],
  },
];


export default function SkillsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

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
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div ref={containerRef}>
      <section id="skills" className="py-16 md:py-24 bg-muted/30 relative overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"
        style={{ y, opacity }}
      />

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-16 h-16 border border-purple-500/20 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }
          }}
        />
        <motion.div
          className="absolute bottom-32 left-16 w-24 h-24 border border-blue-500/20 rounded-lg rotate-45"
          animate={{
            rotate: [45, 135, 45],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="section-container-full relative z-10">
        {/* Section header with stats */}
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
            <Trophy className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              Technical Expertise
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Skills That Drive{" "}
            <span className="gradient-text">Innovation</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle max-w-3xl"
          >
            From frontend interfaces to backend systems and AI integration, I wield a comprehensive toolkit
            to transform ideas into intelligent, scalable, production-ready solutions.
          </motion.p>

        </motion.div>

        {/* Skills showcase */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -4,
                scale: 1.01,
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}
              className="group"
            >
              <Card className="h-full border-2 hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-500 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden">
                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <CardContent className="p-8 relative z-10">
                  {/* Category header */}
                  <div className="text-center mb-6">
                    <motion.div
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${category.color} text-white shadow-xl mb-4`}
                      whileHover={{
                        rotate: [0, -5, 5, 0],
                        scale: 1.05
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <category.icon className="h-8 w-8" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Skills tag cloud */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{
                          scale: 1.05,
                          y: -1,
                          transition: { type: "spring", stiffness: 400, damping: 25 }
                        }}
                        transition={{ delay: 0.03 * skillIndex, duration: 0.3 }}
                        className="group/skill"
                      >
                        <div className={`inline-flex items-center px-3 py-1.5 rounded-full bg-gradient-to-r ${category.color} bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 text-xs font-medium border border-current border-opacity-20 group-hover/skill:border-opacity-40 whitespace-nowrap`}>
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color} mr-2`} />
                          {skill}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    <motion.div
                      animate={{
                        rotate: 360,
                        scale: [1, 1.05, 1]
                      }}
                      transition={{
                        rotate: { duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                        scale: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
                      }}
                    >
                      <category.icon className="w-6 h-6 text-current" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom call-to-action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Zap className="w-5 h-5 text-purple-500" />
            <span className="font-medium text-purple-600 dark:text-purple-400">
              Always Learning, Always Improving
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
    </div>
  );
}
