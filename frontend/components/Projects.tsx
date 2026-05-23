"use client";

import { motion } from "framer-motion";

import {
  ExternalLink,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    title: "AI Resume Analyzer",

    description:
      "An intelligent AI-powered resume analysis platform that parses resumes, extracts skills, identifies skill gaps, and matches candidates with job descriptions using NLP and LLM-based processing.",

    tags: [
      "Python",
      "FastAPI",
      "React",
      "LangChain",
      "LLM",
      "NLP",
    ],

    github:
      "https://github.com/Tarun-Bhavirisetty",

    demo: "#",
  },

  {
    title: "OCR + Image Captioning",

    description:
      "A deep learning-based computer vision pipeline that combines OCR and image caption generation to extract text and automatically describe images for accessibility and intelligent document understanding.",

    tags: [
      "PyTorch",
      "Transformers",
      "OpenCV",
      "OCR",
      "Deep Learning",
    ],

    github:
      "https://github.com/Tarun-Bhavirisetty",

    demo: "#",
  },

  {
    title: "AI Conversational Chatbot",

    description:
      "A modern conversational AI chatbot capable of understanding user queries using NLP and LLM-powered response generation with a scalable FastAPI backend and responsive frontend architecture.",

    tags: [
      "Python",
      "FastAPI",
      "LangChain",
      "LLM",
      "AI",
      "Chatbot",
    ],

    github:
      "https://github.com/Tarun-Bhavirisetty/chatbot",

    demo: "#",
  },

  {
    title: "Networking Simulator",

    description:
      "A Java-based networking simulator demonstrating routing algorithms, packet flow visualization, and protocol behavior including OSPF and BGP for educational and practical networking analysis.",

    tags: [
      "Java",
      "Networking",
      "JavaFX",
      "Simulation",
    ],

    github:
      "https://github.com/Tarun-Bhavirisetty",

    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mb-16 text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />

            Featured Projects
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold mb-5 text-foreground">
            My{" "}

            <span className="text-gradient">
              Projects
            </span>
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            A showcase of AI/ML applications,
            intelligent systems, full-stack
            development projects, and software
            engineering solutions focused on
            real-world impact and scalability.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -6,
              }}
              className="glass-card rounded-3xl p-7 hover:border-cyan-400/40 flex flex-col"
            >
              {/* Content */}
              <div className="flex-1">

                {/* Project Title */}
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tags.map(
                    (tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 rounded-full text-xs font-medium border border-cyan-500/20 bg-cyan-500/10 text-cyan-400"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-4 pt-5 border-t border-border">

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg border border-border hover:border-cyan-400 transition-all duration-300 text-sm font-medium hover:text-cyan-400"
                >
                  GitHub
                </a>

                {/* Demo */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition-all duration-300 text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />

                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}