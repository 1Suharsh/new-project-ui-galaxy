import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PM Internship Recommender",
  description: "Personalized internship suggestions for youth across India",
  keywords: ["internship", "recommender", "PM Internship", "India", "youth", "jobs"],
  authors: [{ name: "PM Internship Recommender Team" }],
  openGraph: {
    title: "PM Internship Recommender",
    description: "Personalized internship suggestions for youth across India",
    url: "https://pm-internship-recommender.vercel.app",
    siteName: "PM Internship Recommender",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PM Internship Recommender",
    description: "Personalized internship suggestions for youth across India",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
