"use client";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import {
  Menu,
  X,
  Terminal,
  Sun,
  Moon,
} from "lucide-react";

import Link from "next/link";

import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mounted, setMounted] =
    useState(false);

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  if (!mounted) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "glass py-4 backdrop-blur-xl border-b border-border"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
        >
          <Terminal className="w-6 h-6 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

          <span className="font-bold text-lg tracking-tight text-foreground">
            Tarun

            <span className="text-cyan-400">
              .AI
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() =>
              setTheme(
                theme === "dark"
                  ? "light"
                  : "dark"
              )
            }
            className="p-2 rounded-full border border-border hover:border-cyan-400 transition-all duration-300"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-cyan-400" />
            )}
          </button>

          {/* Resume */}
          <a
            href="/Resume_final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="px-4 py-2 text-sm font-medium bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-all duration-300 shadow-lg shadow-cyan-500/20"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() =>
            setMobileMenuOpen(
              !mobileMenuOpen
            )
          }
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -15,
          }}
          className="md:hidden absolute top-full left-0 right-0 glass border-t border-border py-6 px-6 flex flex-col gap-5"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() =>
                setMobileMenuOpen(false)
              }
              className="text-base font-medium text-muted-foreground hover:text-cyan-400 transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}

          {/* Mobile Theme */}
          <button
            onClick={() =>
              setTheme(
                theme === "dark"
                  ? "light"
                  : "dark"
              )
            }
            className="flex items-center justify-center gap-2 w-full py-3 rounded-md border border-border hover:border-cyan-400 transition-all duration-300"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-5 h-5 text-yellow-400" />

                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 text-cyan-400" />

                Dark Mode
              </>
            )}
          </button>

          {/* Resume */}
          <a
            href="/Resume_final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            onClick={() =>
              setMobileMenuOpen(false)
            }
            className="w-full text-center px-4 py-3 text-sm font-medium bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-all duration-300"
          >
            Download Resume
          </a>
        </motion.div>
      )}
    </header>
  );
}