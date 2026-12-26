import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import { PHONE_DISPLAY } from "@/lib/data";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AICodex Academy — AI & Coding Institute, Live Online & Offline",
  description:
    `Learn AI, Full-Stack Development, Data Science and Generative AI from anywhere in the world with live mentors, real projects and placement support. Call ${PHONE_DISPLAY}.`,
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
