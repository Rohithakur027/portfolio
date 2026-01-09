"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

// Hook to detect screen size
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return isMobile;
}

// Typewriter effect hook
function useTypewriter(text: string, speed: number = 50) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return displayText;
}

// Floating particles component
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle}
          className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-60"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Animated counter component
function AnimatedCounter({ value, suffix = "", isMobile = false }: { value: number; suffix?: string; isMobile?: boolean }) {
  const [count, setCount] = useState(isMobile ? value : 0);
  const ref = useRef(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (isMobile) return; // Skip animation on mobile

    if (isInView) {
      const timer = setTimeout(() => {
        const increment = value / 50;
        const counter = setInterval(() => {
          setCount((prev) => {
            if (prev >= value) {
              clearInterval(counter);
              return value;
            }
            return prev + increment;
          });
        }, 30);
        return () => clearInterval(counter);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isInView, value, isMobile]);

  return (
    <span ref={ref}>
      {Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const fullText = "Hi, I'm Rohit Thakur";
  const typewriterText = useTypewriter(fullText, 80);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Dynamic background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-background via-background to-purple-900/5 dark:to-purple-900/20 -z-10"
        style={{ y }}
      />

      {/* Enhanced animated background shapes - hidden on mobile */}
      {!isMobile && (
        <div className="absolute inset-0 overflow-hidden -z-10">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 25,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
        </div>
      )}

      {/* Floating particles - hidden on mobile */}
      {!isMobile && <FloatingParticles />}

      {/* Main content */}
      <motion.div
        className="w-full max-w-none px-4 sm:px-6 lg:px-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div
            className="flex-1 text-center lg:text-left space-y-6"
            variants={itemVariants}
          >
            {/* Story introduction */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                Crafting Digital Experiences
              </span>
            </motion.div>

            {/* Animated typewriter title */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="block">
                {typewriterText}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
                  className="text-purple-500"
                >
                  |
                </motion.span>
              </span>
              <motion.span
                className="block gradient-text mt-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.5, duration: 0.8 }}
              >
                Full-Stack Engineer
              </motion.span>
            </motion.h1>

            {/* Enhanced description with storytelling */}
            <motion.p
              className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3 }}
            >
              From NIT Hamirpur to building scalable web applications, my journey is about
              <motion.span
                className="gradient-text font-semibold"
                animate={isMobile ? {} : {
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                {" "}turning ideas into reality
              </motion.span>
              . I specialize in creating impactful products that solve real-world problems.
            </motion.p>

            {/* Statistics showcase */}
            <motion.div
              className="grid grid-cols-3 gap-6 mb-8 max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.5 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  <AnimatedCounter value={250} suffix="+" isMobile={isMobile} />
                </div>
                <div className="text-sm text-muted-foreground">DSA Problems</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  <AnimatedCounter value={15} suffix="+" isMobile={isMobile} />
                </div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  <AnimatedCounter value={2} suffix="+" isMobile={isMobile} />
                </div>
                <div className="text-sm text-muted-foreground">Major Projects</div>
              </div>
            </motion.div>

            {/* Enhanced CTA buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 4 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="lg" className="rounded-full group relative overflow-hidden">
                  <Link href="https://wa.me/7807818119" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <span>Start a Conversation</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={false}
                    />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-2 hover:border-purple-500/50 transition-colors group"
                >
                  <Link href="#projects" className="flex items-center gap-2">
                    <span>Explore My Work</span>
                    <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Creative Animation Section - hidden on mobile */}
          {!isMobile && (
            <motion.div
              className="flex-1 relative max-w-md"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 1.5,
                type: "spring",
                stiffness: 100
              }}
            >
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Animated Code Matrix Background */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/5 to-cyan-500/10"
                  animate={{
                    background: [
                      "linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.05), rgba(6, 182, 212, 0.1))",
                      "linear-gradient(225deg, rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.05), rgba(34, 197, 94, 0.1))",
                      "linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(6, 182, 212, 0.05), rgba(236, 72, 153, 0.1))",
                      "linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.05), rgba(6, 182, 212, 0.1))"
                    ]
                  }}
                  transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY }}
                />

                {/* Floating Code Symbols */}
                {['{', '}', '<', '>', '(', ')', '[', ']', '/', '*', '+', '-', '='].map((symbol, index) => (
                  <motion.div
                    key={index}
                    className="absolute text-purple-400/60 text-lg font-mono"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 0.8, 0.3],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: Math.random() * 2,
                      ease: "easeInOut",
                    }}
                  >
                    {symbol}
                  </motion.div>
                ))}
              </div>

              {/* Central Animated Element */}
              <div className="relative z-10">
                {/* Outer rotating ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-purple-500/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />

                {/* Middle pulsing ring */}
                <motion.div
                  className="absolute inset-4 rounded-full border border-blue-500/40"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />

                {/* Inner rotating elements */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  {/* React/Node icons orbiting */}
                  <motion.div
                    className="absolute w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [0, 360],
                      x: [0, 60, 0, -60, 0],
                      y: [0, 0, 60, 0, -60],
                    }}
                    transition={{
                      rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                      x: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                      y: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 },
                    }}
                  >
                    <span className="text-white text-sm">⚛️</span>
                  </motion.div>

                  <motion.div
                    className="absolute w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [360, 0],
                      x: [0, -50, 0, 50, 0],
                      y: [0, 50, 0, -50, 0],
                    }}
                    transition={{
                      rotate: { duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                      x: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                      y: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 },
                    }}
                  >
                    <span className="text-white text-sm">🟢</span>
                  </motion.div>

                  {/* Central pulsing core */}
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        "0 0 20px rgba(147, 51, 234, 0.5)",
                        "0 0 40px rgba(236, 72, 153, 0.7)",
                        "0 0 20px rgba(59, 130, 246, 0.5)"
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.span
                      className="text-2xl"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                    >
                      🚀
                    </motion.span>
                  </motion.div>

                  {/* Database icon */}
                  <motion.div
                    className="absolute w-6 h-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [0, -360],
                      x: [0, 40, 0, -40, 0],
                      y: [0, -40, 0, 40, 0],
                    }}
                    transition={{
                      rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                      x: { duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                      y: { duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 3 },
                    }}
                  >
                    <span className="text-white text-xs">🗄️</span>
                  </motion.div>
                </div>

                {/* Connecting lines animation */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <motion.path
                    d="M 50 20 Q 80 50 110 80"
                    stroke="rgba(147, 51, 234, 0.3)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                  />
                  <motion.path
                    d="M 20 50 Q 50 80 80 110"
                    stroke="rgba(59, 130, 246, 0.3)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, delay: 1, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                  />
                  <motion.path
                    d="M 80 20 Q 50 50 20 80"
                    stroke="rgba(6, 182, 212, 0.3)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, delay: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                  />
                </svg>
              </div>

              {/* Floating tech stack badges */}
              <motion.div
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
              >
                {['React', 'Node.js', 'TypeScript', 'PostgreSQL'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    className="px-3 py-1 bg-background/80 backdrop-blur-sm border border-border rounded-full text-xs font-medium text-muted-foreground"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 2.5 + index * 0.1 }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(147, 51, 234, 0.1)" }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
