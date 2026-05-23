"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      "Python",
      "Java",
      "C",
      "JavaScript",
      "SQL",
    ],
  },

  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "HTML/CSS",
    ],
  },

  {
    title: "Backend",
    skills: [
      "FastAPI",
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
    ],
  },

  {
    title: "AI / ML",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "OpenCV",
      "TensorFlow",
      "PyTorch",
      "LangChain",
      "Reinforcement Learning",
    ],
  },

  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Networking",
      "VS Code",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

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
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My{" "}

            <span className="text-gradient">
              Skills
            </span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies, frameworks, and tools
            I use to design intelligent systems,
            scalable applications, and modern
            AI-powered solutions.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map(
            (category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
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
                  delay: categoryIndex * 0.1,
                }}
                whileHover={{
                  y: -5,
                }}
                className="glass-card rounded-2xl p-6 hover:border-cyan-400/40"
              >
                {/* Title */}
                <h3 className="text-xl font-semibold mb-6 text-cyan-400">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map(
                    (skill, index) => (
                      <motion.div
                        key={index}
                        whileHover={{
                          scale: 1.05,
                        }}
                        className="px-4 py-2 rounded-lg border border-border bg-card/40 text-sm text-foreground hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
                      >
                        {skill}
                      </motion.div>
                    )
                  )}
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}