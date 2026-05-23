"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import {
  Send,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setStatus("loading");

    console.log(
      "WEB3FORM KEY:",
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    );

    const form = {
     access_key:
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY,

      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.success) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setTimeout(() => {
          setStatus("idle");
        }, 3000);
      } else {
        console.log(
          "WEB3FORMS ERROR:",
          data
        );

        setStatus("error");

        setTimeout(() => {
          setStatus("idle");
        }, 3000);
      }
    } catch (error) {
      console.log(error);

      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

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
          className="max-w-2xl mx-auto"
        >
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-5 text-[var(--foreground)]">
              Let&apos;s{" "}

              <span className="text-gradient">
                Connect
              </span>
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              Interested in AI/ML projects,
              full-stack development, or
              collaborations? Let&apos;s build
              intelligent and impactful
              solutions together.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-3xl p-8 flex flex-col gap-6"
          >
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Name
              </label>

              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                placeholder="Enter your name"
                className="h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                placeholder="Enter your email"
                className="h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Message
              </label>

              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                placeholder="Describe your project..."
                className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none resize-none focus:ring-2 focus:ring-cyan-400 transition-all"
              />
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
              type="submit"
              disabled={
                status === "loading"
              }
              className="h-12 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              {status === "loading" ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : status === "success" ? (
                "Message Sent!"
              ) : status === "error" ? (
                "Error Sending Message"
              ) : (
                <>
                  Send Message

                  <Send className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          {/* Socials */}
          <div className="flex justify-center items-center gap-4 mt-10 flex-wrap">

            <a
              href="https://github.com/Tarun-Bhavirisetty"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full border border-white/10 bg-white/5 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 text-sm"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/tarun-bhavirisetty-59b571361"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full border border-white/10 bg-white/5 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 text-sm"
            >
              LinkedIn
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  );
}