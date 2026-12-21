import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Algorithm Atlas | Understand. Build. Analyse.",
    template: "%s | Algorithm Atlas",
  },
  description:
    "A rigorous, interactive learning environment for data structures, algorithms, and computer science.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
