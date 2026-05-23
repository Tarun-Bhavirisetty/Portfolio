import type { Metadata } from "next";

import "./globals.css";

import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title:
    "Tarun Bhavirisetty | AI/ML Engineer",

  description:
    "Professional AI/ML Engineer Portfolio showcasing machine learning, deep learning, NLP, full-stack AI applications, intelligent systems, and modern software engineering projects.",

  keywords: [
    "AI",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Next.js",
    "FastAPI",
    "Portfolio",
    "Tarun Bhavirisetty",
  ],

  authors: [
    {
      name: "Tarun Bhavirisetty",
    },
  ],

  creator: "Tarun Bhavirisetty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className="
          min-h-screen
          bg-[var(--background)]
          text-[var(--foreground)]
          antialiased
          transition-colors
          duration-300
        "
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}