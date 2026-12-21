import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { LearningProgressProvider } from "@/components/learning-progress-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Algorithm Atlas | Understand. Build. Analyse.",
    template: "%s | Algorithm Atlas",
  },
  description:
    "A rigorous, interactive learning environment for data structures, algorithms, and computer science.",
  applicationName: "Algorithm Atlas",
  keywords: [
    "data structures",
    "algorithms",
    "computer science",
    "interactive learning",
    "algorithm visualization",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ThemeProvider><LearningProgressProvider>{children}</LearningProgressProvider></ThemeProvider>
      </body>
    </html>
  );
}
