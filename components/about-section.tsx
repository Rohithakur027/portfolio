"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Globe, Rocket, GraduationCap, Lightbulb, Target, ArrowRight, MapPin, Calendar, TrendingUp, Brain } from "lucide-react";
import { useRef } from "react";

const journeySteps = [
  {
    year: "2019-2021",
    title: "Academic Excellence",
    description: "Secured 29th rank in HP Board Class 10 among 50,000+ students. Selected for State-Level INSPIRE Science Project Scheme, showcasing early problem-solving abilities.",
    shortDescription: "29th rank in HP Board Class 10. Selected for INSPIRE Science Project Scheme.",
    icon: GraduationCap,
    color: "from-blue-500 to-indigo-500"
  },
  {
    year: "2022-2023",
    title: "Coding Mastery & DSA",
    description: "Started B.Tech Engineering at NIT Hamirpur . Solved 250+ Data Structures and Algorithms problems across LeetCode, GeeksforGeeks, and competitive programming platforms. Mastered full-stack development technologies and analytical thinking.",
    shortDescription: "B.Tech at NIT Hamirpur. Solved 250+ DSA problems. Mastered full-stack development.",
    icon: Code,
    color: "from-blue-500 to-cyan-500"
  },
  {
    year: "2023-2024",
    title: "Leadership & Innovation",
    description: "Coordinator at Entrepreneurship Cell, NIT Hamirpur. Leading E-Summit and workshops, expanding participation by partnering with 5+ organizations and 3+ guest speakers. Organized tech events and managed volunteer teams.",
    shortDescription: "E-Cell Coordinator at NIT Hamirpur. Led E-Summit, partnered with 5+ organizations.",
    icon: Rocket,
    color: "from-purple-500 to-pink-500"
  },
  {
    year: "2024-Present",
    title: "Professional Growth",
    description: "Software Development Intern at Stellar Aviation, working on full-stack development projects for aviation solutions. Contributing to web applications, API development, and database management. Gaining hands-on experience in modern development practices.",
    shortDescription: "SDE Intern at Stellar Aviation. Full-stack development for aviation solutions.",
    icon: Target,
    color: "from-green-500 to-teal-500"
  }
];

const expertise = [
  {
    icon: Code,
    title: "Modern Full-Stack Engineering",
    description: "Building scalable web applications with cutting-edge technologies, from responsive React interfaces to cloud-native backend APIs, microservices, and modern databases.",
    gradient: "from-blue-500 to-purple-500"
  },
  {
    icon: TrendingUp,
    title: "Growth Engineering",
    description: "Driving business growth through technical solutions, optimizing performance, implementing analytics, and building systems that scale with user demand.",
    gradient: "from-green-500 to-teal-500"
  },
  {
    icon: Brain,
    title: "Intelligent Automation",
    description: "Building AI-powered solutions and automated systems that enhance efficiency, from machine learning integrations to workflow automation, reducing manual processes and enabling intelligent decision-making.",
    gradient: "from-purple-500 to-pink-500"
  }
];

export default function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30 relative overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"
        style={{ y }}
      />

      {/* Floating geometric shapes */}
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
        <motion.div
          className="absolute bottom-32 left-16 w-24 h-24 border border-blue-500/20 rounded-lg rotate-45"
          animate={{
            rotate: [45, 135, 45],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="section-container-full relative z-10">
        {/* Section header with storytelling intro */}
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
            <MapPin className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              My Journey So Far
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            From Curiosity to{" "}
            <span className="gradient-text">Code Mastery</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle max-w-3xl"
          >
            From NIT Hamirpur to building scalable web applications, my journey combines
            academic excellence with hands-on development experience. Passionate about creating
            impactful digital solutions and working with innovative companies.
          </motion.p>
        </motion.div>

        {/* Journey Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="mb-20"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text"
          >
            The Timeline of Growth
          </motion.h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-green-500 transform md:-translate-x-0.5"></div>

            {journeySteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <motion.div
                  className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r ${step.color} transform md:-translate-x-2 z-10`}
                  whileHover={{ scale: 1.5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />

                {/* Content card */}
                <motion.div
                  className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-200 dark:hover:border-purple-800">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <motion.div
                          className={`p-3 rounded-full bg-gradient-to-r ${step.color} text-white shadow-lg`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <step.icon className="h-6 w-6" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium text-muted-foreground">{step.year}</span>
                          </div>
                          <h4 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                            {step.title}
                          </h4>
                          {/* Full description on desktop */}
                          <p className="hidden md:block text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                          {/* Short description on mobile */}
                          <p className="block md:hidden text-muted-foreground leading-relaxed text-sm">
                            {step.shortDescription}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expertise showcase */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            What I Bring to the Table
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertise.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 hover:from-card/80 hover:to-card">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      className={`inline-flex p-4 rounded-full bg-gradient-to-r ${skill.gradient} text-white shadow-xl mb-6`}
                      whileHover={{
                        scale: 1.1,
                        rotate: [0, -10, 10, 0],
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <skill.icon className="h-8 w-8" />
                    </motion.div>

                    <h4 className="text-xl font-bold mb-4 group-hover:gradient-text transition-all">
                      {skill.title}
                    </h4>

                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {skill.description}
                    </p>

                    <motion.div
                      className="flex items-center justify-center gap-2 text-sm text-muted-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to action */}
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
            <GraduationCap className="w-5 h-5 text-purple-500" />
            <span className="font-medium text-purple-600 dark:text-purple-400">
              Always Learning, Always Growing
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
