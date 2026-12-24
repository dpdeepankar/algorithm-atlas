import type { Metadata } from "next";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { LearningProgressProvider } from "@/components/learning-progress-provider";
import "./globals.css";
import "./course-content.css";

export const metadata: Metadata = {
  title: { default: "Algorithm Atlas | Understand. Build. Analyse.", template: "%s | Algorithm Atlas" },
  description: "A rigorous, interactive learning environment for data structures, algorithms, statistics, and computer science.",
  applicationName: "Algorithm Atlas",
  keywords: ["data structures", "algorithms", "statistics", "computer science", "interactive learning"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="mathjax-config" strategy="beforeInteractive">{`
          window.MathJax = {
            tex: { inlineMath: [['\\\\(', '\\\\)'], ['$', '$']], displayMath: [['\\\\[', '\\\\]'], ['$$', '$$']] },
            options: { skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'] },
            startup: { typeset: true }
          };
        `}</Script>
        <Script id="mathjax-runtime" src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js" strategy="afterInteractive" />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <ThemeProvider><LearningProgressProvider>{children}</LearningProgressProvider></ThemeProvider>
      </body>
    </html>
  );
}
