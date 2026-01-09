"use client";

import type React from "react";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  MapPin,
  Heart,
  Phone,
  Download,
} from "lucide-react";

export default function ContactSection() {

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);


  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      url: "https://github.com/Rohithakur027",
      label: "GitHub",
      color: "hover:bg-gray-100 dark:hover:bg-gray-800",
      gradient: "from-gray-600 to-gray-800"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/rohit-thakur-7607b8173/",
      label: "LinkedIn",
      color: "hover:bg-blue-100 dark:hover:bg-blue-900/20",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      url: "https://x.com/home",
      label: "Twitter",
      color: "hover:bg-sky-100 dark:hover:bg-sky-900/20",
      gradient: "from-sky-500 to-sky-700"
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      url: "https://www.instagram.com/rohithakur_07/",
      label: "Instagram",
      color: "hover:bg-pink-100 dark:hover:bg-pink-900/20",
      gradient: "from-pink-500 to-pink-700"
    },
  ];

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
    <section id="contact" className="py-16 md:py-24 bg-muted/30 relative overflow-hidden" ref={containerRef}>
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"
        style={{ y, opacity }}
      />

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-12 h-12 border border-purple-500/20 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }
          }}
        />
        <motion.div
          className="absolute bottom-32 right-16 w-16 h-16 border border-blue-500/20 rounded-lg rotate-45"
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
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >

          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Ready to Bring Your{" "}
            <span className="gradient-text">Ideas to Life</span>?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle max-w-3xl"
          >
            Whether you have a project in mind, need consultation, or just want to chat about
            technology and innovation, I'm always excited to connect with like-minded people.
          </motion.p>
        </motion.div>

        <div className="max-w-6xl mx-auto mt-8 md:mt-12 px-4 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Coding Image Side */}
            <motion.div
              variants={itemVariants}
              className="hidden lg:block lg:order-2"
            >
              <div className="relative">
                <motion.div
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop&crop=center"
                    alt="Coding and Programming"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Always Learning</h3>
                    <p className="text-sm opacity-90">Exploring new technologies and building amazing solutions</p>
                  </div>
                </motion.div>

                {/* Floating code icons */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <code className="text-purple-600 dark:text-purple-400 font-mono text-sm">{"</>"}</code>
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <code className="text-blue-600 dark:text-blue-400 font-mono text-sm">{"{}"}</code>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Information Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="order-1"
            >
              <Card className="h-full border-2 hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-300 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl hover:shadow-purple-500/10">
                <CardContent className="p-4 md:p-8">
                <motion.h3
                  className="text-xl md:text-2xl font-bold mb-4 md:mb-8 gradient-text text-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Get In Touch
                </motion.h3>

                <div className="space-y-4 md:space-y-8">
                  {/* Email */}
                  <motion.div
                    className="flex items-start gap-3 md:gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 md:p-4 rounded-full text-white shadow-lg group-hover:shadow-purple-500/50"
                      whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Mail className="h-5 w-5 md:h-6 md:w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 md:mb-2 text-base md:text-lg">Email</h4>
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=rohit.thakur072004@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:underline font-medium"
                      >
                        rohit.thakur072004@gmail.com
                      </a>
                    </div>
                  </motion.div>

                  {/* Location */}
                  <motion.div
                    className="flex items-start gap-3 md:gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 md:p-4 rounded-full text-white shadow-lg group-hover:shadow-blue-500/50"
                      whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <MapPin className="h-5 w-5 md:h-6 md:w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 md:mb-2 text-base md:text-lg">Location</h4>
                      <p className="text-muted-foreground font-medium">
                        Working Remotely | Based in Himachal Pradesh
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Available for remote opportunities worldwide
                      </p>
                    </div>
                  </motion.div>

                  {/* WhatsApp */}
                  <motion.div
                    className="flex items-start gap-3 md:gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.div
                      className="bg-gradient-to-r from-green-500 to-green-600 p-3 md:p-4 rounded-full text-white shadow-lg group-hover:shadow-green-500/50"
                      whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Phone className="h-5 w-5 md:h-6 md:w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 md:mb-2 text-base md:text-lg">WhatsApp</h4>
                      <a
                        href="https://wa.me/7807818119"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 hover:underline font-medium"
                      >
                        +91 7807818119
                      </a>
                    </div>
                  </motion.div>

                  {/* Social Links */}
                  <div>
                    <h4 className="font-semibold mb-4 text-lg">Connect with me</h4>
                    <div className="flex gap-4 justify-center">
                      {socialLinks.map((link, index) => (
                        <motion.a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`bg-secondary ${link.color} p-4 rounded-full transition-all duration-300 group border border-border hover:border-transparent hover:shadow-lg`}
                          aria-label={link.label}
                          whileHover={{
                            scale: 1.1,
                            y: -5,
                            boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                          }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.5 }}
                          >
                            {link.icon}
                          </motion.div>
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Resume Download */}
                  <motion.div
                    className="mt-6 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <motion.a
                      href="https://drive.google.com/drive/folders/1IG9eI9cB1hKHx2q9qUd2A1JXpnRKpmp7?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 group shadow-lg hover:shadow-purple-500/25"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Download className="h-5 w-5" />
                      </motion.div>
                      <span>Download Resume</span>
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                      >
                        📄
                      </motion.div>
                    </motion.a>
                  </motion.div>

                  {/* Fun fact */}
                  <motion.div
                    className="mt-8 p-4 rounded-lg bg-gradient-to-r from-purple-500/5 to-blue-500/5 border border-purple-200/20 dark:border-purple-800/20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-red-500" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Fun fact:</span> I love turning
                        coffee into code and ideas into reality! ☕✨
                      </p>
                    </div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
