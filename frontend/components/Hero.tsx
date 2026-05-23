"use client";

import { motion } from "framer-motion";

import {
  ArrowRight,
  BrainCircuit,
  Download,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background Blur Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-cyan-500/10 rounded-full blur-[150px] opacity-60 pointer-events-none" />

      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[120px] opacity-40 pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">

        {/* Availability Badge */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8 backdrop-blur-md shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

          Available for AI/ML Opportunities
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
        >
          Building{" "}

          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Intelligent
          </span>

          <br />

          AI Systems & Solutions
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
          className="text-lg md:text-xl text-gray-400 dark:text-gray-400 light:text-gray-700 max-w-3xl mb-12 leading-relaxed"
        >
          Hi, I&apos;m{" "}

          <span className="text-cyan-400 font-semibold">
            Tarun Bhavirisetty
          </span>

          , an AI/ML Engineer focused on
          building scalable machine learning
          systems, deep learning pipelines,
          intelligent applications, NLP systems,
          and full-stack AI-powered solutions
          using modern technologies.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.3,
          }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          {/* Projects */}
          <a
            href="#projects"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/20"
          >
            View Projects

            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Contact */}
          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md font-semibold hover:border-cyan-400 transition-all duration-300 hover:scale-105"
          >
            Contact Me
          </a>

          {/* Resume */}
          <a
            href="/Resume_final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-cyan-500/30 text-cyan-400 font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300 hover:scale-105"
          >
            Resume

            <Download className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Tech Badge */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.6,
          }}
          className="flex flex-wrap justify-center items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg"
        >
          <BrainCircuit className="w-5 h-5 text-cyan-400" />

          <span className="text-sm text-gray-300 dark:text-gray-300 light:text-gray-700">
            AI • Machine Learning • Deep Learning
            • NLP • Full Stack Development
          </span>
        </motion.div>
      </div>
    </section>
  );
}